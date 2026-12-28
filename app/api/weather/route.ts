import { NextRequest, NextResponse } from "next/server";

const URL_BASE = "https://api.openweathermap.org/data/2.5/weather";

export async function GET(req: NextRequest) {
  const key = process.env.OPENWEATHER_API_KEY;
  if (!key) return NextResponse.json({ detail: "Weather key is not set (OPENWEATHER_API_KEY)" }, { status: 503 });
  const lat = Number(req.nextUrl.searchParams.get("lat") ?? NaN);
  const lon = Number(req.nextUrl.searchParams.get("lon") ?? NaN);
  const query = new URLSearchParams(
    Number.isFinite(lat) && Number.isFinite(lon)
      ? { lat: lat.toFixed(2), lon: lon.toFixed(2) }
      : { q: process.env.WEATHER_CITY || "Dinajpur,BD" },
  );
  query.set("units", "metric");
  query.set("appid", key);
  try {
    // cached for 10 minutes, so a page refresh does not change the values
    const res = await fetch(`${URL_BASE}?${query}`, { next: { revalidate: 600 } });
    if (!res.ok) return NextResponse.json({ detail: "Weather service error" }, { status: 502 });
    const d = await res.json();
    return NextResponse.json({
      place: d.name,
      description: d.weather[0].description,
      temperature: d.main.temp,
      humidity: d.main.humidity,
      pressure: d.main.pressure,
      wind: d.wind.speed,
      rain_1h: d.rain?.["1h"] ?? 0,
      time: d.dt * 1000,
    });
  } catch {
    return NextResponse.json({ detail: "Weather service unreachable" }, { status: 503 });
  }
}
