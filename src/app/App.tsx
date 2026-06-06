import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "../features/cart/CartContext";
import { Layout } from "./Layout";
import { HomePage } from "../pages/HomePage";
import { ShopPage } from "../pages/ShopPage";
import { CandleSchoolPage } from "../pages/CandleSchoolPage";
import { CandleCarePage } from "../pages/CandleCarePage";
import { ProductPage } from "../pages/ProductPage";
import { AboutPage } from "../pages/AboutPage";
import { ProvenancePage } from "../pages/ProvenancePage";
import { SubscriptionPage } from "../pages/SubscriptionPage";
import { StubPage } from "../pages/StubPage";

export function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="shop" element={<ShopPage />} />
            <Route path="shop/:slug" element={<ProductPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="provenance" element={<ProvenancePage />} />
            <Route path="subscription" element={<SubscriptionPage />} />
            <Route path="loyalty" element={<StubPage title="Loyalty" description="The atelier loyalty programme — coming soon." />} />
            <Route path="candle-school" element={<CandleSchoolPage />} />
            <Route path="candle-care" element={<CandleCarePage />} />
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
