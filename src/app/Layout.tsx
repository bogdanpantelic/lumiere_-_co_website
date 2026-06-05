import { Outlet } from "react-router-dom";
import { Header } from "../components/layout/Header";
import { CartDrawer } from "../features/cart/CartDrawer";

export function Layout() {
  return (
    <>
      <Header />
      <CartDrawer />
      <main>
        <Outlet />
      </main>
    </>
  );
}
