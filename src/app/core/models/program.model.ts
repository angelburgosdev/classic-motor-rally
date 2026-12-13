/** Tipo de actividad del programa (determina el icono/color en el cronograma). */
export type ActivityType = 'admin' | 'social' | 'stage' | 'ceremony';

/** Actividad del cronograma oficial de la jornada. */
export interface Activity {
  id: string;
  /** Hora en formato HH:mm. */
  time: string;
  title: string;
  description: string;
  place: string;
  type: ActivityType;
}

/** Tipo de etapa: enlace (sin cronometrar) o tramo de regularidad (cronometrado). */
export type StageType = 'link' | 'regularity';

/** Etapa de la ruta. `x`/`y` son coordenadas en el plano SVG (viewBox 0 0 800 500). */
export interface Stage {
  id: string;
  order: number;
  name: string;
  from: string;
  to: string;
  km: number;
  /** Velocidad media impuesta (km/h) en los tramos de regularidad. */
  avgSpeed: number | null;
  type: StageType;
  description: string;
  x: number;
  y: number;
}

/** Datos generales del evento. */
export interface EventInfo {
  name: string;
  edition: string;
  date: string;
  /** Fecha/hora ISO de la salida del primer participante (para la cuenta atrás). */
  startDateTime: string;
  meetingPoint: string;
  address: string;
  lat: number;
  lng: number;
  totalKm: number;
  maxEntries: number;
}

/** Estructura completa de public/data/program.json */
export interface ProgramData {
  event: EventInfo;
  activities: Activity[];
  stages: Stage[];
}
