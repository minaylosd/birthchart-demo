export async function getCitiesList(city: string) {
  try {
    const response = await fetch(
      `/api/fetchCity?city=${encodeURIComponent(city)}`,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching cities:", error);
    throw error;
  }
}
