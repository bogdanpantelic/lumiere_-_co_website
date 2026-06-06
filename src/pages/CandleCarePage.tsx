import { Container } from "../components/ui/Container";
import { Section } from "../components/ui/Section";
import { StockistFooter } from "../components/layout/StockistFooter";
import styles from "./CandleCarePage.module.css";

const careTips = [
  {
    title: "The first burn",
    body: "Allow the wax to melt to the edges of the vessel on the first light. This prevents tunnelling and ensures an even pool for every burn after.",
  },
  {
    title: "Trim the wick",
    body: "Before each light, trim the cotton wick to about 5mm. A shorter wick gives a cleaner flame and a steadier scent throw.",
  },
  {
    title: "Burn time",
    body: "We recommend burning for two to three hours at a time, and never more than four. Extinguish, let the wax set, then relight when you are ready.",
  },
  {
    title: "Scent throw",
    body: "Place your candle away from drafts and open windows. A still room lets the fragrance settle and bloom more fully.",
  },
  {
    title: "Safety and reuse",
    body: "Never leave a burning candle unattended. Stop use when 5mm of wax remains. Our vessels can be cleaned with warm water and reused as brush pots or bud vases.",
  },
];

export function CandleCarePage() {
  return (
    <>
      <Section>
        <Container>
          <p className={styles.eyebrow}>Candle care</p>
          <h1>Making the most of your candle</h1>
          <p className={styles.lead}>
            Hand-poured candles reward a little attention. These are the rituals
            we follow in the atelier — and the ones we share with every customer.
          </p>
          <ol className={styles.list}>
            {careTips.map((tip) => (
              <li key={tip.title} className={styles.item}>
                <h2>{tip.title}</h2>
                <p>{tip.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>
      <StockistFooter />
    </>
  );
}
