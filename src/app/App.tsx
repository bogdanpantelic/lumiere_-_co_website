import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "../features/cart/CartContext";
import { Layout } from "./Layout";
import { HomePage } from "../pages/HomePage";
import { ShopPage } from "../pages/ShopPage";
import { CandleSchoolPage } from "../pages/CandleSchoolPage";
import { StubPage } from "../pages/StubPage";

export function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="shop" element={<ShopPage />} />
            <Route path="shop/:slug" element={<StubPage title="Product" description="Product detail page — coming soon." />} />
            <Route path="about" element={<StubPage title="Our Story" description="Élise, the Bermondsey atelier, and our sourcing philosophy — full page coming soon." />} />
            <Route path="provenance" element={<StubPage title="Provenance" description="Farms, foragers, and materials — full page coming soon." />} />
            <Route path="subscription" element={<StubPage title="Subscription" description="Monthly ritual boxes — full page coming soon." />} />
            <Route path="loyalty" element={<StubPage title="Loyalty" description="The atelier loyalty programme — coming soon." />} />
            <Route path="candle-school" element={<CandleSchoolPage />} />
            <Route path="contact" element={<StubPage title="Contact" description="Studio hours and customer care — coming soon." />} />
            <Route path="privacy" element={<StubPage title="Privacy" description="Privacy policy — coming soon." />} />
            <Route path="terms" element={<StubPage title="Terms" description="Terms of service — coming soon." />} />
            <Route path="shipping-returns" element={<StubPage title="Shipping & Returns" description="Shipping and returns policy — coming soon." />} />
          </Route>
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}
