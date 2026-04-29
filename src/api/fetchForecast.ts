import { apiClient } from "./apiClient";
import { type ForecastResponse } from "../models/forecast";

export const fetchForecast = async (
  lat: number,
  lon: number,
): Promise<ForecastResponse> => {
  const { data } = await apiClient.get("/data/2.5/forecast", {
    params: { lat, lon },
  });

  return data;
};
