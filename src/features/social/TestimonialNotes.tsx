import { testimonials } from "../../data/testimonials";
import { Container } from "../../components/ui/Container";
import { Section } from "../../components/ui/Section";
import { Reveal } from "../../components/ui/Reveal";
import styles from "./TestimonialNotes.module.css";
export function TestimonialNotes() {
  return (
    <Section id="testimonials" className={styles.section}>
      <Container>
        <Reveal className={styles.panel}>
          <figure className={styles.media} aria-hidden="true">            <img
              src="/images/social/testi-bg.jpg"
              alt=""
              loading="lazy"
            />
          </figure>
          <div className={styles.content}>
            <header className={styles.header}>
              <p className={styles.eyebrow}>Kind words</p>
              <h2>From our community</h2>
            </header>
            <ul className={styles.grid}>
              {testimonials.map((t, i) => (
                <li
                  key={t.id}
                  className={i === 0 ? styles.featured : styles.card}
                >
                  <blockquote>
                    <p className={styles.quote}>&ldquo;{t.quote}&rdquo;</p>
                    <footer className={styles.attribution}>— {t.attribution}</footer>
                  </blockquote>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>    </Section>
  );
}
