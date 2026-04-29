import { useState } from "react";
import { getFavorites, toggleFavorite, isFavorite } from "../utils/favorites";

import { type FavoriteCity } from "../models/favoriteCity";

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<FavoriteCity[]>(() =>
    getFavorites(),
  );

  const toggle = (city: FavoriteCity) => {
    toggleFavorite(city);
    setFavorites(getFavorites());
  };

  const check = (city: FavoriteCity) => isFavorite(city);

  return { favorites, toggle, check };
};
