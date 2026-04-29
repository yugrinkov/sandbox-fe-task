import { apiClient } from "./apiClient";
import { type ICity } from "../models/city";

export const searchCities = async (inputValue: string) => {
  if (!inputValue) return [];

  const { data } = await apiClient.get(`/geo/1.0/direct`, {
    params: {
      q: inputValue,
      limit: 5,
    },
  });

  return data.map((city: ICity) => ({
    label: `${city.name}, ${city.state ? `${city.state},` : ``} ${city.country}`,
    value: {
      lat: city.lat,
      lon: city.lon,
      name: city.name,
    },
  }));
};
