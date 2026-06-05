import { Container } from "../components/ui/Container";
import { Section } from "../components/ui/Section";
import { WorkshopCalendarMock } from "../features/workshops/WorkshopCalendarMock";
import { StockistFooter } from "../components/layout/StockistFooter";

export function CandleSchoolPage() {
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
            Candle School
          </p>
          <h1>Workshops at the atelier</h1>
          <p>
            Pour, blend, and learn the craft in our Bermondsey studio.
          </p>
        </Container>
      </Section>
      <WorkshopCalendarMock />
      <StockistFooter />
    </>
  );
}
