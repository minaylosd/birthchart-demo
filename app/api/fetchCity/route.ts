import { NextRequest, NextResponse } from "next/server";
import type { OpenCageResult } from "../../types/geoApi";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const city = searchParams.get("city");

  if (!city || city.length < 3) {
    return NextResponse.json(
      { message: "City name must be at least 3 characters long" },
      { status: 400 }
    );
  }

  try {
    const apiKey = process.env.GEOCODE_API_KEY;

    if (!apiKey) {
      throw new Error("Missing GEOCODE_API_KEY");
    }

    const apiUrl = `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(
      city
    )}&key=${apiKey}&language=en`;

    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error(`Failed to fetch data. Status code: ${response.status}`);
    }

    const data = await response.json();

    // Filter unsuitable results
    const filteredCities = (data.results as OpenCageResult[]).filter(
      (item) =>
        item.components._type === "city" ||
        item.components._type === "town" ||
        item.components._type === "township" ||
        item.components._type === "village" ||
        item.components._type === "hamlet"
    );

    return NextResponse.json({ data: filteredCities });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to fetch data" },
      { status: 500 }
    );
  }
}