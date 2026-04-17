interface OpenCageResult {
  components: {
    _type: string;
  };
  formatted: string;
  geometry: {
    lat: number;
    lng: number;
  };
}

export type { OpenCageResult };