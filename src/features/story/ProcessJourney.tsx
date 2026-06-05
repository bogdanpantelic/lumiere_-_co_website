import { Container } from "../../components/ui/Container";
import { Section } from "../../components/ui/Section";
import { Reveal } from "../../components/ui/Reveal";
import { BeforeAfterSlider } from "../../components/ui/BeforeAfterSlider";
import styles from "./ProcessJourney.module.css";

const steps = [
  {
    title: "Botanicals",
    caption: "Foraged and farm-grown ingredients arrive at the studio.",
    image: "/images/process/process-raw.jpg",
    alt: "Raw wax, lavender, and wicks laid out on the studio bench",
  },
  {
    title: "Wax & wick",
    caption: "Natural soy wax melted; cotton wicks centred by hand.",
    image: "/images/story/ingredient-cedarwood.jpg",
    alt: "Cedarwood and botanical materials prepared for blending",
  },
  {
    title: "The pour",
    caption: "Each vessel filled in a single, unhurried pour.",
    image: "/images/process/process-pouring.jpg",
    alt: "Molten wax being poured in the atelier",
  },
  {
    title: "Cure & trim",
    caption: "Candles cure for days; wicks trimmed to the perfect height.",
    image: "/images/story/ingredient-lavender.jpg",
    alt: "Fresh lavender bundled beside curing candles",
  },
  {
    title: "Finished",
    caption: "Labelled, boxed, and ready to light.",
    image: "/images/process/process-finished.jpg",
    alt: "A finished Lumière candle in gift packaging",
  },
];

export function ProcessJourney() {
  return (
    <Section id="process">
      <Container>
        <Reveal as="header" className={styles.header}>
          <p className={styles.eyebrow}>The process</p>
          <h2>From botanical to candle</h2>
          <p>
            Every step happens in our Bermondsey atelier — nothing is
            mass-produced or rushed.
          </p>
        </Reveal>

        <Reveal className={styles.comparison}>
          <BeforeAfterSlider
            beforeSrc="/images/process/process-raw.jpg"
            beforeAlt="Raw botanicals, wax, and wicks on the studio bench"
            afterSrc="/images/process/process-finished.jpg"
            afterAlt="A finished Lumière candle in gift packaging"
            beforeLabel="Raw botanicals"
            afterLabel="Finished candle"
          />
          <p className={styles.comparisonCaption}>
            Drag to compare raw materials with the finished pour.
          </p>
        </Reveal>

        <ol className={styles.track}>
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} className={styles.step} delay={i * 80}>
              <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>
              <figure className={styles.figure}>
                <img src={step.image} alt={step.alt} loading="lazy" />
              </figure>
              <h3>{step.title}</h3>
              <p>{step.caption}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
