import React from 'react';
import { Settings, X } from 'lucide-react';
import { UserSettings } from '../types/music';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  settings: UserSettings;
  onUpdate: (patch: Partial<UserSettings>) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  onClose,
  settings,
  onUpdate
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-slate-800/60 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <Settings className="w-5 h-5 text-sky-400" />
            <h2 className="text-lg font-black text-white">Ajustes de Aprendizaje</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-extrabold uppercase text-slate-400 mb-1">
              Nombre de la pianista
            </label>
            <input
              type="text"
              value={settings.studentName}
              onChange={(e) => onUpdate({ studentName: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white font-bold focus:outline-none focus:border-sky-400"
            />
          </div>

          {(
            [
              {
                key: 'showNoteNames',
                title: 'Mostrar nombres (Do, Re, Mi)',
                desc: 'Muestra el nombre en cada nota y tecla'
              },
              {
                key: 'showFingerNumbers',
                title: 'Mostrar números de dedo (1–5)',
                desc: 'Ayuda a colocar bien las manos en el piano'
              },
              {
                key: 'colorizeNotes',
                title: 'Colores arcoíris por nota',
                desc: 'Cada nota tiene un color alegre fácil de recordar'
              },
              {
                key: 'metronomeEnabled',
                title: 'Metrónomo en Modo Ritmo',
                desc: 'Marca el pulso suave para mantener el tiempo'
              },
              {
                key: 'enableGuidePianoOnTouch',
                title: 'Sonido al tocar teclas en pantalla',
                desc: 'Suena un piano cálido al practicar en el iPad'
              }
            ] as const
          ).map((item) => (
            <label
              key={item.key}
              className="flex items-center justify-between p-3 rounded-2xl bg-slate-800/50 border border-slate-700/60 cursor-pointer"
            >
              <div>
                <div className="font-bold text-sm text-white">{item.title}</div>
                <div className="text-xs text-slate-400">{item.desc}</div>
              </div>
              <input
                type="checkbox"
                checked={settings[item.key]}
                onChange={(e) => onUpdate({ [item.key]: e.target.checked })}
                className="w-5 h-5 accent-sky-500"
              />
            </label>
          ))}
        </div>

        <div className="px-6 py-4 bg-slate-950/60 border-t border-slate-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-black"
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
};
