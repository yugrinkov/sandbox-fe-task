import { useWeather } from "../hooks/useWeather";
import { Card, Heading, Flex, Text, Callout, Box } from "@radix-ui/themes";
import { FavButton } from "./FavButton";

interface IWeatherCardProps {
  lat: number;
  lon: number;
  name: string;
}

export const WeatherCard = ({ lat, lon, name }: IWeatherCardProps) => {
  const { data, isLoading, isError } = useWeather(lat, lon);

  if (isLoading)
    return (
      <Callout.Root color="blue">
        <Callout.Text>Завантажуємо погоду...</Callout.Text>
      </Callout.Root>
    );
  if (isError)
    return (
      <Callout.Root color="red">
        <Callout.Text>
          Щось пішло не так. Спробуйте повторити запит пізніше
        </Callout.Text>
      </Callout.Root>
    );
  if (!data) return null;

  const weather = data.weather[0];

  return (
    <Card>
      <Flex direction="column" align="center">
        <Heading as="h2" size="6">
          {name}
        </Heading>
        <Text size="8">{Math.round(data.main.temp)}°C</Text>
        <Text>{weather.description}</Text>

        <img
          src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
          alt={weather.description}
        />

        <Text>Відчутна температура: {Math.round(data.main.feels_like)}°C</Text>
        <Text>Вологість: {data.main.humidity}%</Text>
        <Text>Швидкість вітру: {data.wind.speed} м/с</Text>
        <Box mt="2">
          <FavButton lat={lat} lon={lon} name={name} />
        </Box>
      </Flex>
    </Card>
  );
};
