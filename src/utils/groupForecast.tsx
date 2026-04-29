import { type ForecastItem } from "../models/forecast";

export interface DailyForecast {
  date: string;
  temp: number;
  description: string;
  icon: string;
}

export const groupByDay = (list: ForecastItem[]): DailyForecast[] => {
  const byDay: Record<string, ForecastItem[]> = {};

  list.forEach((item) => {
    const day = item.dt_txt.split(" ")[0];
    if (!byDay[day]) byDay[day] = [];
    byDay[day].push(item);
  });

  return Object.entries(byDay)
    .slice(0, 5)
    .map(([date, items]) => {
      const target = items.reduce((prev, curr) => {
        const prevHour = new Date(prev.dt_txt).getHours();
        const currHour = new Date(curr.dt_txt).getHours();
        return Math.abs(currHour - 12) < Math.abs(prevHour - 12) ? curr : prev;
      });

      return {
        date,
        temp: target.main.temp,
        description: target.weather[0].description,
        icon: target.weather[0].icon,
      };
    });
};
