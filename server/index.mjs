import fs from 'node:fs';
import http from 'node:http';
import https from 'node:https';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import selfsigned from 'selfsigned';
import QRCode from 'qrcode';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const CERT_DIR = path.join(__dirname, 'certs');

const HTTPS_PORT = Number(process.env.PORT || 8443);
const HELPER_HTTP_PORT = Number(process.env.HELPER_PORT || 8080);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.txt': 'text/plain; charset=utf-8',
  '.mid': 'audio/midi',
  '.midi': 'audio/midi'
};

function getLanIps() {
  const interfaces = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name] || []) {
      if (iface.family === 'IPv4' && !iface.internal) {
        ips.push(iface.address);
      }
    }
  }
  // Prefer typical Wi-Fi LAN ranges (192.168.x.x, 10.x.x.x)
  ips.sort((a, b) => {
    const score = (ip) => (ip.startsWith('192.168.') ? 0 : ip.startsWith('10.') ? 1 : 2);
    return score(a) - score(b);
  });
  return ips;
}

function ensureCertificate(lanIps) {
  fs.mkdirSync(CERT_DIR, { recursive: true });
  const keyPath = path.join(CERT_DIR, 'key.pem');
  const certPath = path.join(CERT_DIR, 'cert.pem');
  const metaPath = path.join(CERT_DIR, 'ips.json');

  const expectedIps = ['127.0.0.1', ...lanIps].sort();
  if (fs.existsSync(keyPath) && fs.existsSync(certPath) && fs.existsSync(metaPath)) {
    try {
      const saved = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
      if (JSON.stringify(saved) === JSON.stringify(expectedIps)) {
        return {
          key: fs.readFileSync(keyPath, 'utf8'),
          cert: fs.readFileSync(certPath, 'utf8')
        };
      }
    } catch {
      // regenerate
    }
  }

  console.log('🔐 Generando certificado HTTPS local para el iPad...');
  const altNames = [
    { type: 2, value: 'localhost' },
    ...expectedIps.map((ip) => ({ type: 7, ip }))
  ];

  const pems = selfsigned.generate(
    [{ name: 'commonName', value: lanIps[0] || 'localhost' }],
    {
      days: 825,
      keySize: 2048,
      algorithm: 'sha256',
      extensions: [
        { name: 'basicConstraints', cA: false },
        {
          name: 'keyUsage',
          digitalSignature: true,
          keyEncipherment: true
        },
        {
          name: 'extKeyUsage',
          serverAuth: true
        },
        {
          name: 'subjectAltName',
          altNames
        }
      ]
    }
  );

  fs.writeFileSync(keyPath, pems.private, 'utf8');
  fs.writeFileSync(certPath, pems.cert, 'utf8');
  fs.writeFileSync(metaPath, JSON.stringify(expectedIps, null, 2), 'utf8');
  return { key: pems.private, cert: pems.cert };
}

function serveStaticApp(req, res) {
  if (!fs.existsSync(DIST_DIR)) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Falta compilar la app. Ejecutá "npm run build" primero.');
    return;
  }

  const reqPath = (req.url || '/').split('?')[0];
  const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(DIST_DIR, safePath === '/' ? 'index.html' : safePath);

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  const isServiceWorker = path.basename(filePath) === 'sw.js';
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const cacheControl = ext === '.html' || isServiceWorker ? 'no-cache' : 'public, max-age=3600';
  const isVideo = ext === '.mp4' || ext === '.webm';
  const totalSize = fs.statSync(filePath).size;

  if (isVideo && req.headers.range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
    if (!match) {
      res.writeHead(416, { 'Content-Range': `bytes */${totalSize}` });
      res.end();
      return;
    }
    const start = match[1] ? Number(match[1]) : 0;
    const end = match[2] ? Math.min(Number(match[2]), totalSize - 1) : totalSize - 1;
    if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= totalSize) {
      res.writeHead(416, { 'Content-Range': `bytes */${totalSize}` });
      res.end();
      return;
    }
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${totalSize}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': end - start + 1,
      'Content-Type': contentType,
      'Cache-Control': cacheControl
    });
    fs.createReadStream(filePath, { start, end }).pipe(res);
    return;
  }

  const headers = {
    'Content-Type': contentType,
    'Cache-Control': cacheControl
  };
  if (isVideo) {
    headers['Accept-Ranges'] = 'bytes';
    headers['Content-Length'] = totalSize;
  }
  res.writeHead(200, headers);
  fs.createReadStream(filePath).pipe(res);
}

async function start() {
  const lanIps = getLanIps();
  const primaryIp = lanIps[0] || '127.0.0.1';
  const ipadHttpsUrl = `https://${primaryIp}:${HTTPS_PORT}`;
  const localHttpsUrl = `https://localhost:${HTTPS_PORT}`;
  const { key, cert } = ensureCertificate(lanIps);

  // 1. Main HTTPS server for iPad Safari microphone access
  const httpsServer = https.createServer({ key, cert }, serveStaticApp);

  httpsServer.listen(HTTPS_PORT, '0.0.0.0', async () => {
    console.log('\n======================================================');
    console.log('🎹  SIMPLY OLIVIA · SERVIDOR LOCAL PARA IPAD LISTO');
    console.log('======================================================\n');
    console.log(`📱 En el iPad (Safari):  ${ipadHttpsUrl}`);
    console.log(`💻 En esta PC:           ${localHttpsUrl}`);
    console.log(`🧭 Página de ayuda QR:   http://localhost:${HELPER_HTTP_PORT}\n`);
    console.log('Escaneá este código QR con la cámara del iPad:\n');
    try {
      const asciiQr = await QRCode.toString(ipadHttpsUrl, { type: 'terminal', small: true });
      console.log(asciiQr);
    } catch {
      // ignore QR terminal errors
    }
    console.log('💡 Primera vez en Safari del iPad:');
    console.log('   1. Abrí el enlace HTTPS y tocá "Mostrar detalles" -> "visitar este sitio web".');
    console.log('   2. Tocá "Conectar Micrófono" y aceptá el permiso.');
    console.log('   3. Opcional: Compartir -> "Agregar a pantalla de inicio" para tener el ícono.\n');
    console.log('Presioná Ctrl + C para cerrar el servidor.\n');
  });

  // 2. Friendly HTTP helper page with big QR code & instructions
  const qrDataUrl = await QRCode.toDataURL(ipadHttpsUrl, {
    width: 300,
    margin: 2,
    color: { dark: '#0f172a', light: '#ffffff' }
  });

  const helperServer = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Conectar el iPad · Simply Olivia</title>
  <style>
    body { margin:0; font-family: system-ui, -apple-system, sans-serif; background: #0f172a; color: #f8fafc; display:flex; align-items:center; justify-content:center; min-height:100vh; padding:24px; }
    .card { max-width:560px; width:100%; background:#1e293b; border:1px solid #334155; border-radius:28px; padding:32px; text-align:center; box-shadow:0 25px 50px rgba(0,0,0,.45); }
    h1 { margin:0 0 8px; font-size:28px; }
    p { color:#cbd5e1; line-height:1.5; }
    .qr { background:#fff; padding:14px; border-radius:20px; display:inline-block; margin:18px 0; }
    .url { display:block; background:#0f172a; color:#38bdf8; font-weight:800; font-size:18px; padding:12px 16px; border-radius:14px; text-decoration:none; margin:10px 0 18px; word-break:break-all; }
    ol { text-align:left; color:#e2e8f0; line-height:1.6; padding-left:20px; font-size:14px; }
    .btn { display:inline-block; margin-top:14px; padding:12px 22px; background:#38bdf8; color:#0f172a; font-weight:900; border-radius:14px; text-decoration:none; }
  </style>
</head>
<body>
  <div class="card">
    <h1>🎹 Simply Olivia para iPad</h1>
    <p>Apuntá la cámara del iPad a este QR (en la misma red Wi-Fi):</p>
    <div class="qr"><img src="${qrDataUrl}" alt="QR Simply Olivia" width="240" height="240" /></div>
    <a class="url" href="${ipadHttpsUrl}">${ipadHttpsUrl}</a>
    <ol>
      <li>Abrí el enlace en <strong>Safari</strong> del iPad.</li>
      <li>La primera vez Safari dirá que es una conexión local privada: tocá <strong>Mostrar detalles → visitar este sitio web</strong> (eso habilita el micrófono).</li>
      <li>Tocá <strong>Conectar Micrófono → Permitir</strong> y apoyá el iPad en el atril del piano.</li>
      <li>Tip: tocá <strong>Compartir → Agregar a pantalla de inicio</strong> para que quede como app nativa.</li>
    </ol>
    <a class="btn" href="${localHttpsUrl}">Abrir ahora en esta PC</a>
  </div>
</body>
</html>`);
  });

  helperServer.listen(HELPER_HTTP_PORT, '0.0.0.0');
}

start().catch((err) => {
  console.error('Error iniciando Simply Olivia:', err);
  process.exit(1);
});
