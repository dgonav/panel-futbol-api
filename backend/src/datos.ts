// Los datos se guardan en la memoria del servidor.
// Si se reinicia el servidor, los partidos registrados se borran.

export type Equipo = {
  id: number;
  nombre: string;
  escudo: string;
};

export type Partido = {
  id: number;
  localId: number;
  visitanteId: number;
  golesLocal: number;
  golesVisitante: number;
};

export const equipos: Equipo[] = [
  { id: 1, nombre: "Junior", escudo: "escudos/junior.svg" },
  { id: 2, nombre: "Atlético Nacional", escudo: "escudos/nacional.svg" },
  { id: 3, nombre: "Millonarios", escudo: "escudos/millonarios.svg" },
  { id: 4, nombre: "América de Cali", escudo: "escudos/america.svg" },
  { id: 5, nombre: "Santa Fe", escudo: "escudos/santafe.svg" },
  { id: 6, nombre: "Independiente Medellín", escudo: "escudos/medellin.svg" },
];

export const partidos: Partido[] = [];

// Contador para el id de los partidos
export const contador = { partido: 1 };
