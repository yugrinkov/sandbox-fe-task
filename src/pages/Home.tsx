import { Flex, Card, Heading, Box } from "@radix-ui/themes";
import CityPicker from "../components/CityPicker";
import { WeatherCard } from "../components/WeatherCard";
import { Forecast } from "../components/Forecast";
import type { ICity } from "../models/city";
import { useState } from "react";
import { useParams } from "react-router-dom";

const HomePage = () => {
  const [selectedCity, setSelectedCity] = useState<ICity | null>(null);
  const { pathLat, pathLon, pathName } = useParams();

  const paramLat = pathLat ? Number(pathLat) : null;
  const paramLon = pathLon ? Number(pathLon) : null;

  const lat =
    paramLat !== null
      ? paramLat
      : selectedCity
        ? Number(selectedCity.lat)
        : null;
  const lon =
    paramLon !== null
      ? paramLon
      : selectedCity
        ? Number(selectedCity.lon)
        : null;
  const name = pathName ?? selectedCity?.name ?? "";

  const hasGeoCoordinates = lat != null && lon != null;

  const onSelectCity = (city: ICity) => {
    setSelectedCity(city);
  };

  return (
    <Flex align="center" gap="6">
      <Flex flexShrink="0" gap="6" direction="column" width="100%">
        {!pathLat && !pathLon && (
          <Card size="4">
            <>
              <Heading as="h3" size="6" trim="start" mb="2">
                Знайдіть місто
              </Heading>

              <Flex gap="3" mb="5">
                <Box flexGrow="1">
                  <CityPicker onSelectCity={onSelectCity} />
                </Box>
              </Flex>
            </>
          </Card>
        )}
        {hasGeoCoordinates && (
          <>
            <WeatherCard lat={lat} lon={lon} name={name} />
            <Forecast lat={lat} lon={lon} />
          </>
        )}
      </Flex>
    </Flex>
  );
};

export default HomePage;
