import {
  horoscopeApiResponse,
  calculatedChartData,
  zodiacSign,
  calculatedAstros,
  calculatedAxes,
} from "../types/horoscope";

// calculate longitude based on ascendant offset
function calculateDrawingLongitude(ascPos: number, longitude: number) {
  const drawingOffset = 270 - ascPos;
  let drawingLongitude = longitude + drawingOffset;
  if (drawingLongitude < 0) {
    drawingLongitude += 360;
  } else if (drawingLongitude >= 360) {
    drawingLongitude -= 360;
  }
  return drawingLongitude;
}

// add calculated longitude
function prepareData(responseData: horoscopeApiResponse): calculatedChartData {
  console.log("Preparing data with response:", responseData);
  const zodiacSigns: zodiacSign[] = [
    { name: "aries", start: 0 },
    { name: "taurus", start: 30 },
    { name: "gemini", start: 60 },
    { name: "cancer", start: 90 },
    { name: "leo", start: 120 },
    { name: "virgo", start: 150 },
    { name: "libra", start: 180 },
    { name: "scorpio", start: 210 },
    { name: "sagittarius", start: 240 },
    { name: "capricorn", start: 270 },
    { name: "aquarius", start: 300 },
    { name: "pisces", start: 330 },
  ];

  const ascPos = responseData.axes.asc.position.longitude;

  const astros = Object.fromEntries(
    Object.entries(responseData.astros).map(([key, astro]) => [
      key,
      {
        ...astro,
        position: {
          ...astro.position,
          drawingLongitude: calculateDrawingLongitude(
            ascPos,
            astro.position.longitude,
          ),
        },
      },
    ]),
  ) as calculatedAstros;

  const axes = Object.fromEntries(
    Object.entries(responseData.axes).map(([key, axis]) => [
      key,
      {
        ...axis,
        position: {
          ...axis.position,
          drawingLongitude: calculateDrawingLongitude(
            ascPos,
            axis.position.longitude,
          ),
        },
      },
    ]),
  ) as calculatedAxes;

  const houses = responseData.houses.map((house) => ({
    ...house,
    position: {
      ...house.position,
      drawingLongitude: calculateDrawingLongitude(
        ascPos,
        house.position.longitude,
      ),
    },
  }));

  const zodiac = zodiacSigns.map((sign) => ({
    ...sign,
    start: calculateDrawingLongitude(ascPos, sign.start),
  }));

  return {
    ...responseData,
    astros,
    axes,
    houses,
    zodiac,
  };
}

export { prepareData };
