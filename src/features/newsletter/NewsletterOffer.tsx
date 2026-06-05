import { useState, type FormEvent } from "react";
import { Container } from "../../components/ui/Container";
import { Section } from "../../components/ui/Section";
import { Reveal } from "../../components/ui/Reveal";
import { Input } from "../../components/ui/Input";import { Button } from "../../components/ui/Button";
import styles from "./NewsletterOffer.module.css";

type OfferType = "percent_off" | "free_sample";

interface NewsletterOfferProps {
  offer?: OfferType;
}

const offerCopy: Record<OfferType, { headline: string; detail: string }> = {
  percent_off: {
    headline: "10% off your first order",
    detail: "Join the atelier list and receive a welcome code by email.",
  },
  free_sample: {
    headline: "A complimentary scent sample",
    detail: "Sign up and we will post a votive from our current collection.",
  },
};

export function NewsletterOffer({ offer = "percent_off" }: NewsletterOfferProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const copy = offerCopy[offer];

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  return (
    <Section id="newsletter" variant="sage">
      <Container narrow>
        <Reveal className={styles.panel}>
          <p className={styles.eyebrow}>Letters from the atelier</p>          <h2>{copy.headline}</h2>
          <p>{copy.detail}</p>

          {submitted ? (
            <p className={styles.success}>
              You are on the list. Watch your inbox — we only write when there
              is something worth lighting.
            </p>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <Input
                label="Email address"
                hideLabel
                type="email"
                name="email"
                placeholder="your@email.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Button type="submit">Join the atelier list</Button>
            </form>
          )}

          <p className={styles.gdpr}>
            We respect your privacy. Unsubscribe anytime. See our{" "}
            <a href="/privacy">privacy policy</a>.
          </p>
        </Reveal>
      </Container>    </Section>
  );
}
