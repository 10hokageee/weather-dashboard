import type { GeocodingResponse, GeocodingResult } from "../types/city";

export const cityRequest = async (
  city: string,
): Promise<GeocodingResult | null> => {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5&language=en&format=json`,
  );

  if (!response.ok) {
    throw new Error(`${response.status}`);
  }

  const data: GeocodingResponse = await response.json();

  return data.results?.[0] ?? null;
};
