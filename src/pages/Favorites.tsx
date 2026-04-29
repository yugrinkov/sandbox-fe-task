import { useFavorites } from "../hooks/useFavorites";
import { useNavigate } from "react-router-dom";
import { Callout, Button, Separator, Flex, Box, Text } from "@radix-ui/themes";

export default function FavoritesPage() {
  const { favorites, toggle } = useFavorites();
  const navigate = useNavigate();

  if (!favorites.length) {
    return (
      <Callout.Root color="blue">
        <Callout.Text>Поки що немає обраних міст</Callout.Text>
      </Callout.Root>
    );
  }

  return (
    <Box>
      {favorites.map((city) => (
        <>
          <Flex
            height="60px"
            pl="4"
            pr="4"
            className="hoverable"
            direction="row"
            justify="between"
            align="center"
            key={`${city.lat}-${city.lon}`}
            onClick={() => navigate(`/${city.lat}/${city.lon}/${city.name}`)}
          >
            <Text>{city.name}</Text>

            <Button
              onClick={(e) => {
                e.stopPropagation();
                toggle(city);
              }}
            >
              Видалити
            </Button>
          </Flex>
          <Separator size="4" my="0" />
        </>
      ))}
    </Box>
  );
}
