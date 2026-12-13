/** Categorías de participación del rally. */
export type VehicleCategory = 'sport' | 'classic' | 'exhibition';

/** Tipo de carrocería (se usa para elegir la ilustración y como dato técnico). */
export type BodyType = 'roadster' | 'coupe' | 'saloon' | 'compact';

/** Hito del historial de un vehículo. */
export interface VehicleMilestone {
  year: number;
  event: string;
}

/** Vehículo participante tal y como llega del mock JSON (public/data/vehicles.json). */
export interface Vehicle {
  id: string;
  dorsal: number;
  brand: string;
  model: string;
  year: number;
  category: VehicleCategory;
  bodyType: BodyType;
  country: string;
  /** Potencia en CV. */
  power: number;
  /** Cilindrada en cc. */
  displacement: number;
  engine: string;
  /** Velocidad máxima en km/h. */
  topSpeed: number;
  /** Peso en kg. */
  weight: number;
  color: string;
  driver: string;
  coDriver: string;
  featured: boolean;
  image: string;
  imageAlt: string;
  summary: string;
  history: VehicleMilestone[];
}

/** Etiquetas legibles de cada categoría (única fuente para toda la UI). */
export const CATEGORY_LABELS: Record<VehicleCategory, string> = {
  sport: 'Regularidad Sport',
  classic: 'Regularidad Clásica',
  exhibition: 'Concentración',
};

export const BODY_LABELS: Record<BodyType, string> = {
  roadster: 'Roadster / Descapotable',
  coupe: 'Coupé',
  saloon: 'Berlina',
  compact: 'Utilitario',
};
