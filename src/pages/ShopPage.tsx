import { CollectionGrid } from "../features/catalog/CollectionGrid";
import { SamplerBuilder } from "../features/sampler/SamplerBuilder";
import { FindYourScentQuiz } from "../features/quiz/FindYourScentQuiz";
import { Container } from "../components/ui/Container";
import { Section } from "../components/ui/Section";
import { StockistFooter } from "../components/layout/StockistFooter";
import { collectionContent } from "../data/collection";
import styles from "./ShopPage.module.css";

export function ShopPage() {
  return (
    <>
      <Section>
        <Container>
          <p className={styles.eyebrow}>Shop</p>
          <h1>The collection</h1>
          <div className={styles.intro}>
            {collectionContent.shopIntro.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        </Container>
      </Section>
      <SamplerBuilder />
      <CollectionGrid showClosing />
      <FindYourScentQuiz />
      <StockistFooter />
    </>
  );
}
