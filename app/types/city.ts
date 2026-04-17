interface CityInterface {
  geometry: {
    lat: number;
    lng: number;
  };
  components: {
    city?: string;
    town?: string;
    village?: string;
    township?: string;
    hamlet?: string;
    "ISO_3166-1_alpha-3": string;
    _normalized_city: string;
    country: string;
  };
  annotations: {
    timezone: {
      name: string;
      offset_string: string;
    };
  };
  formatted: string;
}

export type { CityInterface };