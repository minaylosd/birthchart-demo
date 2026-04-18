import { calculatedPlanet } from "./horoscope";

interface radiuses {
  width: number;
  CX: number;
  CY: number;
  zodiacR: number;
  houseR: number;
  planetR: number;
  aspectR: number;
}

interface nodes {
  id: string;
  planet: calculatedPlanet;
  radians: number;
  idealX: number;
  idealY: number;
  x: number;
  y: number;
}

interface popupControls {
  storedData: any;
  open: () => void;
  close: () => void;
  aspects: any;
  zodiac: any;
  aspectsSymbols: any;
}

export type { radiuses, nodes, popupControls };
