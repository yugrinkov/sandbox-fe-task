import { useForecast } from "../hooks/useForecast";
import { Card, Box, Heading, Flex, Text, Callout } from "@radix-ui/themes";

interface IForecastProps {
  lat: number;
  lon: number;
}

export const Forecast = ({ lat, lon }: IForecastProps) => {
  const { data, isLoading, isError } = useForecast(lat, lon);

  if (isLoading)
    return (
      <Callout.Root color="blue">
        <Callout.Text>Завантажуємо прогноз...</Callout.Text>
      </Callout.Root>
    );
  if (isError)
    return (
      <Callout.Root color="red">
        <Callout.Text>Проблема із завантаженням даних</Callout.Text>
      </Callout.Root>
    );
  if (!data) return null;

  return (
    <Box>
      <Heading align="center" mb="6">
        Прогноз погоди на 5 днів
      </Heading>

      <Flex direction="row" align="center" justify="center" gap="4" wrap="wrap">
        {data.days.map((day) => (
          <Card key={day.date}>
            <Box width="128px" minHeight="156px">
              <Flex direction="column" align="center">
                <Text>{new Date(day.date).toLocaleDateString()}</Text>
                <img
                  src={`https://openweathermap.org/img/wn/${day.icon}.png`}
                  alt={day.description}
                />
                <Text weight="bold">{Math.round(day.temp)}°C</Text>
                <Text align="center">{day.description}</Text>
              </Flex>
            </Box>
          </Card>
        ))}
      </Flex>
    </Box>
  );
};
