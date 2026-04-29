import { Outlet, Link } from "react-router-dom";
import { TabNav } from "@radix-ui/themes";
import { useLocation } from "react-router-dom";

export const MainLayout = () => {
  const location = useLocation();

  const isFavoritesActive = location.pathname === "/favorites";
  return (
    <div>
      <TabNav.Root mb="4">
        <Link to="/">
          <TabNav.Link active={!isFavoritesActive}>Головна</TabNav.Link>
        </Link>

        <Link to="/favorites">
          <TabNav.Link active={isFavoritesActive}>Обрані міста</TabNav.Link>
        </Link>
      </TabNav.Root>

      <Outlet />
    </div>
  );
};
