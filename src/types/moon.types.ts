export interface Location {
  nome: string;
  lat: number;
  lng: number;
  distancia?: number;
}

export interface MoonPhaseData {
  fraction: number;
  phase: number;
  phaseName: string;
  angle: number;
}

export interface DayPhase {
  day: number;
  date: Date;
  phase: MoonPhaseData;
}

export interface MoonTimes {
  rise: Date | null;
  set: Date | null;
}
