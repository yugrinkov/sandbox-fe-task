import { useQuery } from "@tanstack/react-query";
import { fetchWeather } from "../api/fetchWeather";

export const useWeather = (lat: number, lon: number) => {
  return useQuery({
    queryKey: ["weather", lat, lon],
    queryFn: () => fetchWeather(lat, lon),
    enabled: !!lat && !!lon,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
};
