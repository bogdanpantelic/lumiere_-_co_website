import { CollectionGrid } from "../features/catalog/CollectionGrid";
import { Container } from "../components/ui/Container";
import { Section } from "../components/ui/Section";
import { StockistFooter } from "../components/layout/StockistFooter";

export function ShopPage() {
  return (
    <>
      <Section>
        <Container>
          <p
            style={{
              fontSize: "var(--text-label)",
              textTransform: "uppercase",
              letterSpacing: "var(--tracking-label)",
              color: "var(--color-olive-smoke)",
            }}
          >
            Shop
          </p>
          <h1>The collection</h1>
          <p>Every scent poured by hand in our Bermondsey atelier.</p>
        </Container>
      </Section>
      <CollectionGrid />
      <StockistFooter />
    </>
  );
}
