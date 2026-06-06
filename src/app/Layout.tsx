import { Outlet } from "react-router-dom";
import { Header } from "../components/layout/Header";
import { CartDrawer } from "../features/cart/CartDrawer";
import { QuizPrompt } from "../features/quiz/QuizPrompt";
import { ScrollToTop } from "./ScrollToTop";

export function Layout() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <CartDrawer />
      <QuizPrompt />
      <main>
        <Outlet />
      </main>
    </>
  );
}
