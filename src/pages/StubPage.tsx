import { Link } from "react-router-dom";
import { Container } from "../components/ui/Container";
import { Section } from "../components/ui/Section";
import { StockistFooter } from "../components/layout/StockistFooter";

interface StubPageProps {
  title: string;
  description: string;
}

export function StubPage({ title, description }: StubPageProps) {
  return (
    <>
      <Section>
        <Container narrow>
          <h1>{title}</h1>
          <p>{description}</p>
          <p>
            <Link to="/">Return home</Link>
          </p>
        </Container>
      </Section>
      <StockistFooter />
    </>
  );
}
