"use client";

import { useCallback, useEffect, useState } from "react";

export interface Weather {
  place: string; description: string; temperature: number; humidity: number;
  pressure: number; wind: number; rain_1h: number; time: number;
}

/** Latest observation for the browser's location, or the server's default city. */
export function useWeather() {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (query: string) => {
    try {
      const res = await fetch(`/api/weather?${query}`);
      const body = await res.json();
      if (!res.ok) throw new Error(body.detail);
      setWeather(body);
      setError(null);
    } catch (e) {
      setWeather(null);
      setError(e instanceof Error ? e.message : "Weather unavailable");
    }
  }, []);

  const refresh = useCallback(() => {
    if (!navigator.geolocation) return void load("");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => load(`lat=${coords.latitude}&lon=${coords.longitude}`),
      () => load(""),
      { timeout: 8000, maximumAge: 600000 },
    );
  }, [load]);

  useEffect(() => {
    refresh();
    const timer = setInterval(refresh, 600000);
    return () => clearInterval(timer);
  }, [refresh]);

  return { weather, error, refresh };
}
