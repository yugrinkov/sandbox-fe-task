import axios from "axios";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_WEATHER_API_URL,
  params: {
    appid: import.meta.env.VITE_OPEN_WEATHER_KEY,
    units: import.meta.env.VITE_OPEN_WEATHER_UNITS,
    lang: import.meta.env.VITE_OPEN_WEATHER_LANGUAGE,
  },
});
