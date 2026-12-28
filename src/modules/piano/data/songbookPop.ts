import { createSongbookEntry, SongbookEntry } from './songbookHelper';
import {
  RIVER_FLOWS_AVANZADO_BPM,
  RIVER_FLOWS_AVANZADO_ITEMS,
  RIVER_FLOWS_FACIL_BPM,
  RIVER_FLOWS_FACIL_ITEMS,
  RIVER_FLOWS_INTERMEDIO_BPM,
  RIVER_FLOWS_INTERMEDIO_ITEMS
} from './riverFlowsInYou';
import {
  NUVOLE_BIANCHE_AVANZADO_BPM,
  NUVOLE_BIANCHE_AVANZADO_ITEMS,
  NUVOLE_BIANCHE_FACIL_BPM,
  NUVOLE_BIANCHE_FACIL_ITEMS,
  NUVOLE_BIANCHE_INTERMEDIO_BPM,
  NUVOLE_BIANCHE_INTERMEDIO_ITEMS
} from './songs/pop/nuvoleBianche';
import {
  LET_IT_BE_AVANZADO_BPM,
  LET_IT_BE_AVANZADO_ITEMS,
  LET_IT_BE_FACIL_BPM,
  LET_IT_BE_FACIL_ITEMS,
  LET_IT_BE_INTERMEDIO_BPM,
  LET_IT_BE_INTERMEDIO_ITEMS
} from './songs/pop/letItBe';
import {
  IMAGINE_AVANZADO_BPM,
  IMAGINE_AVANZADO_ITEMS,
  IMAGINE_FACIL_BPM,
  IMAGINE_FACIL_ITEMS,
  IMAGINE_INTERMEDIO_BPM,
  IMAGINE_INTERMEDIO_ITEMS
} from './songs/pop/imagine';
import {
  CLOCKS_AVANZADO_BPM,
  CLOCKS_AVANZADO_ITEMS,
  CLOCKS_FACIL_BPM,
  CLOCKS_FACIL_ITEMS,
  CLOCKS_INTERMEDIO_BPM,
  CLOCKS_INTERMEDIO_ITEMS
} from './songs/pop/clocks';
import {
  VIVA_LA_VIDA_AVANZADO_BPM,
  VIVA_LA_VIDA_AVANZADO_ITEMS,
  VIVA_LA_VIDA_FACIL_BPM,
  VIVA_LA_VIDA_FACIL_ITEMS,
  VIVA_LA_VIDA_INTERMEDIO_BPM,
  VIVA_LA_VIDA_INTERMEDIO_ITEMS
} from './songs/pop/vivaLaVida';
import {
  A_THOUSAND_MILES_AVANZADO_BPM,
  A_THOUSAND_MILES_AVANZADO_ITEMS,
  A_THOUSAND_MILES_FACIL_BPM,
  A_THOUSAND_MILES_FACIL_ITEMS,
  A_THOUSAND_MILES_INTERMEDIO_BPM,
  A_THOUSAND_MILES_INTERMEDIO_ITEMS
} from './songs/pop/aThousandMiles';
import {
  SOMEONE_LIKE_YOU_AVANZADO_BPM,
  SOMEONE_LIKE_YOU_AVANZADO_ITEMS,
  SOMEONE_LIKE_YOU_FACIL_BPM,
  SOMEONE_LIKE_YOU_FACIL_ITEMS,
  SOMEONE_LIKE_YOU_INTERMEDIO_BPM,
  SOMEONE_LIKE_YOU_INTERMEDIO_ITEMS
} from './songs/pop/someoneLikeYou';
import {
  PERFECT_AVANZADO_BPM,
  PERFECT_AVANZADO_ITEMS,
  PERFECT_FACIL_BPM,
  PERFECT_FACIL_ITEMS,
  PERFECT_INTERMEDIO_BPM,
  PERFECT_INTERMEDIO_ITEMS
} from './songs/pop/perfect';
import {
  HALLELUJAH_AVANZADO_BPM,
  HALLELUJAH_AVANZADO_ITEMS,
  HALLELUJAH_FACIL_BPM,
  HALLELUJAH_FACIL_ITEMS,
  HALLELUJAH_INTERMEDIO_BPM,
  HALLELUJAH_INTERMEDIO_ITEMS
} from './songs/pop/hallelujah';

export const POP_SONGBOOK: SongbookEntry[] = [
  // 1. River Flows in You — Yiruma (versión completa estilo Kassia · 10th Anniversary)
  createSongbookEntry({
    id: 'river-flows-in-you',
    title: 'River Flows in You',
    artist: 'Yiruma (Kassia)',
    genre: 'pop',
    emoji: '💧',
    featured: true,
    description:
      '¡La versión completa de 47 compases al estilo Kassia (10th Anniversary)! Tema inicial, ambos clímax en semicorcheas hasta Mi6, voces internas, reprise suave y final ritardando.',
    bpm: RIVER_FLOWS_INTERMEDIO_BPM,
    easyBpm: RIVER_FLOWS_FACIL_BPM,
    hardBpm: RIVER_FLOWS_AVANZADO_BPM,
    timeSignature: [4, 4],
    keySignature: 'A',
    melody: RIVER_FLOWS_INTERMEDIO_ITEMS,
    easyItems: RIVER_FLOWS_FACIL_ITEMS,
    mediumItems: RIVER_FLOWS_INTERMEDIO_ITEMS,
    hardItems: RIVER_FLOWS_AVANZADO_ITEMS,
    tipFacil:
      '¡47 compases completos en 100% teclas blancas (Do Mayor)! Arrancá tranquila en Modo Espera y dejá que el río fluya sin apuro.',
    tipMedio:
      'Versión completa original en La Mayor (Fa#, Do#, Sol#): subí suave hasta Do#6–Mi6 en las olas y sostené las pausas expresivas.',
    tipDificil:
      'Arreglo completo a 2 manos fiel al estilo Kassia: bajos arpegiados Fa#m–Re–La–Mi con pedal expresivo, ambas olas en semicorcheas y final ritardando.'
  }),

  // 2. Nuvole Bianche — Ludovico Einaudi (Featured, full 88 bars in Fm/Ab)
  createSongbookEntry({
    id: 'nuvole-bianche',
    title: 'Nuvole Bianche',
    artist: 'Ludovico Einaudi',
    genre: 'pop',
    emoji: '☁️',
    featured: true,
    description:
      '¡Versión completa de 88 compases en Fa menor / Lab Mayor! Intro flotante, tema A y ondas ascendentes, clímax apasionado, calma pp, reprise y final que se desvanece.',
    bpm: NUVOLE_BIANCHE_INTERMEDIO_BPM,
    easyBpm: NUVOLE_BIANCHE_FACIL_BPM,
    hardBpm: NUVOLE_BIANCHE_AVANZADO_BPM,
    timeSignature: [4, 4],
    melody: NUVOLE_BIANCHE_INTERMEDIO_ITEMS,
    easyItems: NUVOLE_BIANCHE_FACIL_ITEMS,
    mediumItems: NUVOLE_BIANCHE_INTERMEDIO_ITEMS,
    hardItems: NUVOLE_BIANCHE_AVANZADO_ITEMS,
    tipFacil:
      'Melodía completa de 88 compases en Fa menor (Lab, Sib, Reb, Mib): respirá en las pausas y dejá flotar cada frase.',
    tipMedio:
      'Arreglo completo a 2 manos con olas arpegiadas Fa–Reb–Lab–Mib y pedal suave cambiando en cada acorde.',
    tipDificil:
      'Versión de concierto: semicorcheas brillantes antes del clímax, octavas graves en la izquierda y contraste pp → ff → pp.'
  }),

  // 3. Let It Be — The Beatles (Featured, full 64 bars in C major)
  createSongbookEntry({
    id: 'let-it-be',
    title: 'Let It Be',
    artist: 'The Beatles',
    genre: 'pop',
    emoji: '☀️',
    featured: true,
    description:
      '¡Versión completa de 64 compases en Do Mayor! Intro gospel, las 3 estrofas, interludio melódico, estribillos con bajada Fa–Mi–Re–Do y final luminoso.',
    bpm: LET_IT_BE_INTERMEDIO_BPM,
    easyBpm: LET_IT_BE_FACIL_BPM,
    hardBpm: LET_IT_BE_AVANZADO_BPM,
    timeSignature: [4, 4],
    melody: LET_IT_BE_INTERMEDIO_ITEMS,
    easyItems: LET_IT_BE_FACIL_ITEMS,
    mediumItems: LET_IT_BE_INTERMEDIO_ITEMS,
    hardItems: LET_IT_BE_AVANZADO_ITEMS,
    tipFacil:
      'Toda la canción completa en teclas blancas: cantá la melodía por dentro para sentir el pulso cálido de balada.',
    tipMedio:
      'La rueda Do–Sol–Lam–Fa y la bajada Fa–Mi–Re–Do sostienen todo el tema: apoyá firme cada cambio de acorde.',
    tipDificil:
      'Acordes gospel llenos, octavas en el estribillo final e interludio expresivo sobre bajos potentes.'
  }),

  // 4. Imagine — John Lennon (full 60 bars in C major)
  createSongbookEntry({
    id: 'imagine',
    title: 'Imagine',
    artist: 'John Lennon',
    genre: 'pop',
    emoji: '🕊️',
    description:
      '¡Versión completa de 60 compases en Do Mayor! El riff original Do–DoMaj7–Fa con su adorno La–Sib–Si, las 3 estrofas, ambos estribillos y final sereno.',
    bpm: IMAGINE_INTERMEDIO_BPM,
    easyBpm: IMAGINE_FACIL_BPM,
    hardBpm: IMAGINE_AVANZADO_BPM,
    timeSignature: [4, 4],
    melody: IMAGINE_INTERMEDIO_ITEMS,
    easyItems: IMAGINE_FACIL_ITEMS,
    mediumItems: IMAGINE_INTERMEDIO_ITEMS,
    hardItems: IMAGINE_AVANZADO_ITEMS,
    tipFacil:
      'Llevá un pulso tranquilo y dejá respirar las notas largas de cada verso y estribillo.',
    tipMedio:
      'Alterná con dulzura entre Do, DoMaj7 y Fa, y disfrutá el cambio a Lam–Rem–Sol en "Imagine all the people".',
    tipDificil:
      'Acordes abiertos con el adorno cromático La–Sib–Si y un sonido redondo y cantabile en "You may say I\'m a dreamer".'
  }),

  // 5. Clocks — Coldplay (full 104 bars in Eb major + Gb-Db-Ab bridge)
  createSongbookEntry({
    id: 'clocks',
    title: 'Clocks',
    artist: 'Coldplay',
    genre: 'pop',
    emoji: '🕰️',
    description:
      '¡Versión completa de 104 compases en Mib Mayor! El hipnótico ostinato 3+3+2, estrofas, coros, puente "nothing else compares" en Solb–Reb–Lab, clímax y outro.',
    bpm: CLOCKS_INTERMEDIO_BPM,
    easyBpm: CLOCKS_FACIL_BPM,
    hardBpm: CLOCKS_AVANZADO_BPM,
    timeSignature: [4, 4],
    melody: CLOCKS_INTERMEDIO_ITEMS,
    easyItems: CLOCKS_FACIL_ITEMS,
    mediumItems: CLOCKS_INTERMEDIO_ITEMS,
    hardItems: CLOCKS_AVANZADO_ITEMS,
    tipFacil:
      'Sentí el acento 1-2-3, 1-2-3, 1-2 en Mib–Sibm–Fam: cuando le agarrás el motor rítmico, fluye solo.',
    tipMedio:
      'Mantené la mano derecha armada sobre cada acorde mientras la izquierda marca los bajos sincopados.',
    tipDificil:
      'Ostinato brillante a 2 manos con octavas pulsantes en el puente Solb–Reb–Lab y el clímax final.'
  }),

  // 6. Viva La Vida — Coldplay (full 104 bars in Ab major)
  createSongbookEntry({
    id: 'viva-la-vida',
    title: 'Viva La Vida',
    artist: 'Coldplay',
    genre: 'pop',
    emoji: '👑',
    description:
      '¡Versión completa de 104 compases en Lab Mayor! El groove sincopado de cuerdas Reb–Mib–Lab–Fam, ambas estrofas, coros, puente "Oh-oh-oh", clímax y final épico.',
    bpm: VIVA_LA_VIDA_INTERMEDIO_BPM,
    easyBpm: VIVA_LA_VIDA_FACIL_BPM,
    hardBpm: VIVA_LA_VIDA_AVANZADO_BPM,
    timeSignature: [4, 4],
    melody: VIVA_LA_VIDA_INTERMEDIO_ITEMS,
    easyItems: VIVA_LA_VIDA_FACIL_ITEMS,
    mediumItems: VIVA_LA_VIDA_INTERMEDIO_ITEMS,
    hardItems: VIVA_LA_VIDA_AVANZADO_ITEMS,
    tipFacil:
      'Rebotá livianito en las notas repetidas y sostené el pulso alegre de principio a fin.',
    tipMedio:
      'El groove staccato Reb–Mib–Lab–Fam empuja toda la canción: marcá bien el primer tiempo de cada compás.',
    tipDificil:
      'Versión de estadio: bajos en octavas staccato, tríadas llenas y un puente "Oh-oh-oh" bien enérgico.'
  }),

  // 7. A Thousand Miles — Vanessa Carlton (Featured, full 84 bars in original B major)
  createSongbookEntry({
    id: 'a-thousand-miles',
    title: 'A Thousand Miles',
    artist: 'Vanessa Carlton',
    genre: 'pop',
    emoji: '🚗',
    featured: true,
    description:
      '¡Versión completa de 84 compases en la tonalidad original Si Mayor! El icónico riff saltarín, estrofas, pre-estribillos, coros, puente y gran final brillante.',
    bpm: A_THOUSAND_MILES_INTERMEDIO_BPM,
    easyBpm: A_THOUSAND_MILES_FACIL_BPM,
    hardBpm: A_THOUSAND_MILES_AVANZADO_BPM,
    timeSignature: [4, 4],
    melody: A_THOUSAND_MILES_INTERMEDIO_ITEMS,
    easyItems: A_THOUSAND_MILES_FACIL_ITEMS,
    mediumItems: A_THOUSAND_MILES_INTERMEDIO_ITEMS,
    hardItems: A_THOUSAND_MILES_AVANZADO_ITEMS,
    tipFacil:
      'Tomate el riff en Si Mayor despacito en Modo Espera: las 5 teclas negras se vuelven un mapa súper claro.',
    tipMedio:
      'Uní el brillo saltarín de la derecha con la famosa bajada del bajo Si–La#–Sol#–Mi.',
    tipDificil:
      'Octavas chispeantes staccato en el riff original y acompañamiento potente en el puente y estribillo final.'
  }),

  // 8. Someone Like You — Adele (full 68 bars in original A major)
  createSongbookEntry({
    id: 'someone-like-you',
    title: 'Someone Like You',
    artist: 'Adele',
    genre: 'pop',
    emoji: '💜',
    description:
      '¡Versión completa de 68 compases en La Mayor! Arpegios rodantes en semicorcheas, intro, ambas estrofas, pre-estribillos, puente apasionado, gran final y outro pp.',
    bpm: SOMEONE_LIKE_YOU_INTERMEDIO_BPM,
    easyBpm: SOMEONE_LIKE_YOU_FACIL_BPM,
    hardBpm: SOMEONE_LIKE_YOU_AVANZADO_BPM,
    timeSignature: [4, 4],
    keySignature: 'A',
    melody: SOMEONE_LIKE_YOU_INTERMEDIO_ITEMS,
    easyItems: SOMEONE_LIKE_YOU_FACIL_ITEMS,
    mediumItems: SOMEONE_LIKE_YOU_INTERMEDIO_ITEMS,
    hardItems: SOMEONE_LIKE_YOU_AVANZADO_ITEMS,
    tipFacil:
      'Cantá cada frase larga con dulzura en La Mayor (Fa#, Do#, Sol#): es una balada llena de emoción.',
    tipMedio:
      'La bajada La–Sol#–Fa#–Re en arpegios le da toda la magia: mantené la izquierda suave y pareja.',
    tipDificil:
      'Semicorcheas rodantes completas en la izquierda, octavas en el estribillo y cierre susurrado pp.'
  }),

  // 9. Perfect — Ed Sheeran (full 108 bars in original Ab major, 6/8)
  createSongbookEntry({
    id: 'perfect',
    title: 'Perfect',
    artist: 'Ed Sheeran',
    genre: 'pop',
    emoji: '💫',
    description:
      '¡Versión completa de 108 compases en Lab Mayor y compás 6/8! Intro balanceada, estrofas, pre-estribillos, ambos coros, puente ascendente, final y outro tierno.',
    bpm: PERFECT_INTERMEDIO_BPM,
    easyBpm: PERFECT_FACIL_BPM,
    hardBpm: PERFECT_AVANZADO_BPM,
    timeSignature: [6, 8],
    melody: PERFECT_INTERMEDIO_ITEMS,
    easyItems: PERFECT_FACIL_ITEMS,
    mediumItems: PERFECT_INTERMEDIO_ITEMS,
    hardItems: PERFECT_AVANZADO_ITEMS,
    tipFacil:
      'Contá "1-2-3, 4-5-6" como un vals dulce en Lab Mayor: dejá que la melodía se meza con calma.',
    tipMedio:
      'La mano izquierda arpegia Lab–Fam–Reb–Mib como una guitarra acústica en 6/8 con cambios de pedal limpios.',
    tipDificil:
      'Balada completa de concierto con arpegios amplios en 6/8, octavas expresivas en los coros y final delicado.'
  }),

  // 10. Hallelujah — Leonard Cohen (full 100 bars in original C major, 6/8)
  createSongbookEntry({
    id: 'hallelujah',
    title: 'Hallelujah',
    artist: 'Leonard Cohen',
    genre: 'pop',
    emoji: '🕯️',
    description:
      '¡Versión completa de 100 compases en Do Mayor y compás 6/8! Intro arpegiada, las 4 estrofas con el "acorde secreto", todos los coros, eco pp y cadencia final.',
    bpm: HALLELUJAH_INTERMEDIO_BPM,
    easyBpm: HALLELUJAH_FACIL_BPM,
    hardBpm: HALLELUJAH_AVANZADO_BPM,
    timeSignature: [6, 8],
    melody: HALLELUJAH_INTERMEDIO_ITEMS,
    easyItems: HALLELUJAH_FACIL_ITEMS,
    mediumItems: HALLELUJAH_INTERMEDIO_ITEMS,
    hardItems: HALLELUJAH_AVANZADO_ITEMS,
    tipFacil:
      'Todo en teclas blancas con el vaivén tibio del 6/8: contá "1-2-3, 4-5-6" bien relajada.',
    tipMedio:
      'Disfrutá cómo cambian los colores Do–Lam–Fa–Sol–Mi7–Lam debajo del "Hallelujah" con pedal limpio.',
    tipDificil:
      'Gran arco dinámico de p hasta ff en el penúltimo coro, seguido de un eco susurrado y cadencia final luminosa.'
  })
];
