import { useQuery } from "@tanstack/react-query";
import { fetchForecast } from "../api/fetchForecast";
import { groupByDay } from "../utils/groupForecast";

export const useForecast = (lat: number, lon: number) => {
  return useQuery({
    queryKey: ["forecast", lat, lon],
    queryFn: () => fetchForecast(lat, lon),
    enabled: !!lat && !!lon,
    staleTime: 5 * 60 * 1000,
    select: (data) => ({
      city: data.city.name,
      days: groupByDay(data.list),
    }),
  });
};
