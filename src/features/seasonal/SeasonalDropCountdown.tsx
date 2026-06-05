import { useState, type FormEvent } from "react";
import { seasonalDrop } from "../../data/seasonalDrop";
import { useCountdown } from "../../lib/useCountdown";
import { Container } from "../../components/ui/Container";
import { Section } from "../../components/ui/Section";
import { CountdownUnit } from "../../components/ui/CountdownUnit";
import { Reveal } from "../../components/ui/Reveal";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import styles from "./SeasonalDropCountdown.module.css";
export function SeasonalDropCountdown() {
  const countdown = useCountdown(seasonalDrop.launchAt);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  return (
    <Section id="seasonal-drop" className={styles.section}>
      <Container>
        <Reveal className={styles.panel}>
          <figure className={styles.media}>            <img
              src="/images/seasonal/seasonal-hero.jpg"
              alt="Limited seasonal candles with dried botanicals and smoke"
              loading="lazy"
            />
          </figure>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>Seasonal drop</p>
            <h2>{seasonalDrop.name}</h2>
            <p>{seasonalDrop.description}</p>
          </div>

          {countdown.isComplete ? (
            <p className={styles.live}>The drop is live — explore the collection.</p>
          ) : (
            <div
              className={styles.timer}
              role="timer"
              aria-live="polite"
              aria-atomic="true"
            >
              <CountdownUnit value={countdown.days} label="Days" />
              <CountdownUnit value={countdown.hours} label="Hours" />
              <CountdownUnit value={countdown.minutes} label="Minutes" />
              <CountdownUnit value={countdown.seconds} label="Seconds" />
            </div>
          )}

          <form className={styles.form} onSubmit={handleSubmit}>
            {submitted ? (
              <p className={styles.success}>
                You are on the waitlist. We will write when the edit launches.
              </p>
            ) : (
              <>
                <Input
                  label="Email for launch notification"
                  hideLabel
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Button type="submit">Join the waitlist</Button>
              </>
            )}
          </form>
        </Reveal>
      </Container>    </Section>
  );
}
