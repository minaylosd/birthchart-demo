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
  aspects: NodeListOf<Element> | null;
  zodiac: string | null;
  aspectsSymbols: Record<string, string> | null;
}

export type { radiuses, nodes, popupControls };
