// "use client";
// import { useState } from "react";

// const CityInput = () => {
//   const [city, setCity] = useState("");
//   return (
//     <div className="flex w-full items-center justify-between cursor-pointer">
//       <label htmlFor="birth-place">Place</label>

//       <input
//         type="text"
//         id="birth-place"
//         name="birth-place"
//         required
//         autoComplete="off"
//         value={city}
//         onChange={(e) => setCity(e.target.value)}
//         className="text-2xl font-display outline-none pb-2 border-b border-white"
//       />
//     </div>
//   );
// };

// export default CityInput;

"use client";
import { useState, useEffect } from "react";
import StarLoader from "./StarLoader";
import { useDebounce } from "../../lib/useDebounce";
import { convertTimeZoneFormat } from "../../lib/helpers";
import { CityInterface } from "../../types/city";

interface CityData {
  latitude: string;
  longitude: string;
  timezone: string;
}

const CityInput = ({
  onCitySelect,
}: {
  onCitySelect: (cityData: CityData) => void;
}) => {
  const [city, setCity] = useState("");
  const debouncedCity = useDebounce(city, 300);
  const [cities, setCities] = useState<CityInterface[]>([]);
  const [loadingCities, setLoadingCities] = useState(false);
  const [error, setError] = useState(null);
  const [showCitiesList, setShowCitiesList] = useState(false);
  const [isSelecting, setIsSelecting] = useState(false);

  useEffect(() => {
    if (isSelecting) {
      setIsSelecting(false);
      return;
    }

    const fetchCities = async () => {
      if (debouncedCity.length < 3) {
        setShowCitiesList(false);
        setCities([]);
        return;
      }

      setLoadingCities(true);

      try {
        const response = await fetch(
          `/api/fetchCity?city=${encodeURIComponent(debouncedCity)}`,
        );

        if (!response.ok) {
          throw new Error(
            `Failed to fetch data. Status code: ${response.status}`,
          );
        }

        const data = await response.json();

        setCities(data.data);
        setShowCitiesList(true);
        setError(null);
      } catch (err: any) {
        setError(err.message);
        setCities([]);
      } finally {
        setTimeout(() => {
          setLoadingCities(false);
        }, 1500);
      }
    };

    fetchCities();
  }, [debouncedCity]);

  const selectCity = (i: number) => {
    setIsSelecting(true);
    const cityName: string =
      cities[i].components._normalized_city +
      ", " +
      cities[i].components.country;

    const cityData: {
      latitude: string;
      longitude: string;
      timezone: string;
    } = {
      latitude: cities[i].geometry.lat.toString(),
      longitude: cities[i].geometry.lng.toString(),
      timezone: convertTimeZoneFormat(
        cities[i].annotations.timezone.offset_string,
      ),
    };

    setCity(cityName);
    onCitySelect(cityData);
    setCities([]);
    setShowCitiesList(false);
  };

  return (
    <div className="flex flex-col w-full">
      <div className="flex w-full items-center justify-between gap-8 cursor-pointer">
        <label htmlFor="birth-place">Place</label>

        <div className="flex w-full border-b border-white items-center justify-between gap-2 py-0 px-1 city-wrapper">
          <input
            type="text"
            id="birth-place"
            name="birth-place"
            required
            autoComplete="off"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="text-2xl font-display outline-none pb-2 w-full"
          />

          {loadingCities && <StarLoader />}
          {!loadingCities && city.length > 0 && (
            <div onClick={() => setCity("")}>&#10005;</div>
          )}
        </div>
      </div>

      {error && <p className="text-sm mt-2 text-red-500">{error}</p>}

      {showCitiesList && cities.length > 0 && (
        <ul className="mt-2">
          {cities.map((c: any, index: number) => (
            <li
              key={index}
              className="flex justify-between items-center gap-4 pt-0 pb-2 border-b border-white cursor-pointer"
              onClick={() => selectCity(index)}>
              <div>
                <h4>
                  {c.components.city ||
                    c.components.town ||
                    c.components.village ||
                    c.components.township ||
                    c.components.hamlet}
                  ,{c.components["ISO_3166-1_alpha-3"]}
                </h4>
                <p>{c.formatted}</p>
              </div>
              <div>
                <p className="timezone">
                  {c.annotations.timezone.offset_string.substr(0, 3)}:
                  {c.annotations.timezone.offset_string.substr(3)}
                </p>
                <p className="geometry">
                  lat: {c.geometry.lat.toFixed(2)}, lng:
                  {c.geometry.lng.toFixed(2)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CityInput;
