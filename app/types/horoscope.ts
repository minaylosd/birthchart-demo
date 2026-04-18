interface position {
  longitude: number;
  degrees: number;
  minutes: number;
  seconds: number;
}

interface calculatedPosition extends position {
  drawingLongitude: number;
}

interface planet {
  name: string;
  position: position;
  speed: number;
  retrograde: boolean;
  sign: number;
  type: string;
}

interface calculatedPlanet extends planet {
  position: calculatedPosition;
}

interface astros {
  sun: planet;
  moon: planet;
  mercury: planet;
  venus: planet;
  mars: planet;
  jupiter: planet;
  saturn: planet;
  uranus: planet;
  neptune: planet;
  pluto: planet;
  chiron: planet;
  lilith: planet;
  ceres: planet;
  vesta: planet;
  pallas: planet;
  juno: planet;
}

interface calculatedAstros {
  sun: calculatedPlanet;
  moon: calculatedPlanet;
  mercury: calculatedPlanet;
  venus: calculatedPlanet;
  mars: calculatedPlanet;
  jupiter: calculatedPlanet;
  saturn: calculatedPlanet;
  uranus: calculatedPlanet;
  neptune: calculatedPlanet;
  pluto: calculatedPlanet;
  chiron: calculatedPlanet;
  lilith: calculatedPlanet;
  ceres: calculatedPlanet;
  vesta: calculatedPlanet;
  pallas: calculatedPlanet;
  juno: calculatedPlanet;
}

interface positionSign {
  position: position;
  sign: number;
}

interface calculatedPositionSign extends positionSign {
  position: calculatedPosition;
}

interface axes {
  asc: positionSign;
  dc: positionSign;
  mc: positionSign;
  ic: positionSign;
}

interface calculatedAxes {
  asc: calculatedPositionSign;
  dc: calculatedPositionSign;
  mc: calculatedPositionSign;
  ic: calculatedPositionSign;
}

interface aspect {
  name: string;
  direction: string;
  first: {
    name: string;
    exist: boolean;
  };
  second: {
    name: string;
    exist: boolean;
  };
}

interface zodiacSign {
  name: string;
  start: number;
}

interface horoscopeApiResponse {
  astros: astros;
  axes: axes;
  houses: positionSign[];
  aspects: {
    sun: aspect[];
    moon: aspect[];
    mercury: aspect[];
    venus: aspect[];
    mars: aspect[];
    jupiter: aspect[];
    saturn: aspect[];
    uranus: aspect[];
    neptune: aspect[];
    pluto: aspect[];
    chiron: aspect[];
    lilith: aspect[];
    ceres: aspect[];
    vesta: aspect[];
    pallas: aspect[];
    juno: aspect[];
  };
}

interface calculatedChartData {
  astros: calculatedAstros;
  axes: calculatedAxes;
  houses: calculatedPositionSign[];
  aspects: {
    sun: aspect[];
    moon: aspect[];
    mercury: aspect[];
    venus: aspect[];
    mars: aspect[];
    jupiter: aspect[];
    saturn: aspect[];
    uranus: aspect[];
    neptune: aspect[];
    pluto: aspect[];
    chiron: aspect[];
    lilith: aspect[];
    ceres: aspect[];
    vesta: aspect[];
    pallas: aspect[];
    juno: aspect[];
  };
  zodiac: zodiacSign[];
}

export type { horoscopeApiResponse, calculatedChartData, zodiacSign, calculatedPlanet, calculatedAstros, calculatedAxes, calculatedPositionSign };
