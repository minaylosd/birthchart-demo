import { NextRequest, NextResponse } from "next/server";
import { prepareData } from "../../lib/horoscopeHelpers";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("query");
  if (!query) {
    return NextResponse.json(
      { message: "Query parameter is required" },
      { status: 400 },
    );
  }
  const [date, time, latitude, longitude, timezone] = query.split("?");

  if (!date || !time || !latitude || !longitude || !timezone) {
    return NextResponse.json(
      { message: "All parameters are required" },
      { status: 400 },
    );
  }

  const apiUrl = process.env.ASTROLOGY_API_URL;
  const fulldate = `${date}T${time}${timezone}`;
  const params = {
    time: fulldate,
    latitude: latitude,
    longitude: longitude,
    houseSystem: "P",
  };

  const url = new URL(apiUrl!);
  url.search = new URLSearchParams(params).toString();

  try {
    const response = await fetch(url);
    const apiData = await response.json();
    const calculatedData = prepareData(apiData.data);

    return NextResponse.json({ calculatedData });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: `Failed to fetch data: ${error}` },
      { status: 500 },
    );
  }
}
