import type { ChartFormState } from "../types/chartForm";
import type { calculatedChartData } from "../types/horoscope";

export async function getHoroscope(chartForm: ChartFormState) {
  const { date, time, latitude, longitude, timezone } = chartForm;
  try {
    const response = await fetch(
      `/api/getHoroscope?query=${date}?${time}?${latitude}?${longitude}?${encodeURIComponent(timezone)}`,
    );
    const data: calculatedChartData = await response.json();

    return data;
  } catch (error) {
    console.error("Error fetching cities:", error);
    throw error;
  }
}
