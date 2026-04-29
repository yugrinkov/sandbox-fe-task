import { useFavorites } from "../hooks/useFavorites";
import { Button } from "@radix-ui/themes";

interface Props {
  name: string;
  lat: number;
  lon: number;
}

export const FavButton = ({ name, lat, lon }: Props) => {
  const { toggle, check } = useFavorites();

  const city = { name, lat, lon };
  const favorite = check(city);

  return (
    <Button variant="soft" onClick={() => toggle(city)}>
      {favorite ? "★ Видалити з обраних" : "☆ Додати в обрані"}
    </Button>
  );
};
