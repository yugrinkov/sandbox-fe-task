import { apiClient } from "./apiClient";
import { type WeatherResponse } from "../models/weather";

export const fetchWeather = async (
  lat: number,
  lon: number,
): Promise<WeatherResponse> => {
  const { data } = await apiClient.get("/data/2.5/weather", {
    params: { lat, lon },
  });

  return data;
};
