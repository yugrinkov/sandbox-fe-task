import { type FavoriteCity } from "../models/favoriteCity";

const STORAGE_KEY = "favorite_cities";

export const getFavorites = (): FavoriteCity[] => {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
};

export const saveFavorites = (cities: FavoriteCity[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cities));
};

export const toggleFavorite = (city: FavoriteCity) => {
  const current = getFavorites();

  const exists = current.some((c) => c.lat === city.lat && c.lon === city.lon);

  if (exists) {
    const updated = current.filter(
      (c) => !(c.lat === city.lat && c.lon === city.lon),
    );
    saveFavorites(updated);
    return false;
  } else {
    const updated = [...current, city];
    saveFavorites(updated);
    return true;
  }
};

export const isFavorite = (city: FavoriteCity) => {
  return getFavorites().some((c) => c.lat === city.lat && c.lon === city.lon);
};
