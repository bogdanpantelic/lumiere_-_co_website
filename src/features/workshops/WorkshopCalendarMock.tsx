import { useState } from "react";
import { Link } from "react-router-dom";
import { workshopSlots } from "../../data/workshops";
import type { WorkshopSlot } from "../../types/workshop";
import { formatPrice } from "../../lib/formatPrice";
import { Container } from "../../components/ui/Container";
import { Section } from "../../components/ui/Section";
import { Reveal } from "../../components/ui/Reveal";
import { Button } from "../../components/ui/Button";import styles from "./WorkshopCalendarMock.module.css";

interface WorkshopCalendarMockProps {
  compact?: boolean;
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
  }).format(new Date(iso + "T12:00:00"));
}

function statusLabel(slot: WorkshopSlot) {
  if (slot.status === "full") return "Full";
  if (slot.status === "few_left")
    return `${slot.spotsLeft} places left`;
  return "Available";
}

export function WorkshopCalendarMock({ compact }: WorkshopCalendarMockProps) {
  const [selected, setSelected] = useState<WorkshopSlot | null>(null);
  const [booked, setBooked] = useState(false);

  function handleBook() {
    if (!selected || selected.status === "full") return;
    setBooked(true);
  }

  return (
    <Section id="workshops" variant="cream">
      <Container>
        <Reveal className={styles.layout}>
          <figure className={styles.media}>            <img
              src={
                compact
                  ? "/images/workshops/workshop-scene.jpg"
                  : "/images/workshops/workshop-detail.jpg"
              }
              alt={
                compact
                  ? "Guests learning to pour candles in the Bermondsey atelier"
                  : "Hands holding a lit Cedarwood and Sage candle in the studio"
              }
              loading="lazy"
            />
          </figure>
          <div className={styles.main}>
            <header className={styles.header}>
              <p className={styles.eyebrow}>Candle School</p>
              <h2>Workshops at the atelier</h2>
              <p>
                Learn to pour and blend in our Bermondsey studio. Booking is a
                preview — confirmation will connect to our calendar soon.
              </p>
              {compact && (
                <Link to="/candle-school" className={styles.fullPage}>
                  View full schedule
                </Link>
              )}
            </header>

            <p className={styles.mockBadge} role="status">
              Preview booking — your place is not reserved until our live system is
              connected.
            </p>

            <ul className={styles.slots}>
              {workshopSlots.slice(0, compact ? 4 : undefined).map((slot) => (
                <li key={slot.id}>
                  <button
                    type="button"
                    className={`${styles.slot} ${selected?.id === slot.id ? styles.selected : ""} ${slot.status === "full" ? styles.unavailable : ""}`}
                    onClick={() => {
                      setBooked(false);
                      setSelected(slot);
                    }}
                    disabled={slot.status === "full"}
                    aria-pressed={selected?.id === slot.id}
                  >
                    <span className={styles.date}>{formatDate(slot.date)}</span>
                    <span className={styles.time}>{slot.time}</span>
                    <span className={styles.title}>{slot.title}</span>
                    <span className={styles.meta}>
                      {slot.duration} · {formatPrice(slot.priceGbp)}
                    </span>
                    <span
                      className={`${styles.status} ${slot.status === "available" ? styles.statusAvailable : slot.status === "few_left" ? styles.statusFewLeft : styles.statusFull}`}
                    >
                      {statusLabel(slot)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            {selected && (
              <aside className={styles.summary} aria-live="polite">
                <h3>Your selection</h3>
                <p>
                  <strong>{selected.title}</strong>
                  <br />
                  {formatDate(selected.date)} at {selected.time}
                  <br />
                  {formatPrice(selected.priceGbp)} · {selected.duration}
                </p>
                {booked ? (
                  <p className={styles.confirmed}>
                    Thank you. This is a preview booking — we will email you when
                    live reservations open.
                  </p>
                ) : (
                  <Button
                    type="button"
                    onClick={handleBook}
                    disabled={selected.status === "full"}
                  >
                    Book your place
                  </Button>
                )}
              </aside>
            )}
          </div>
        </Reveal>
      </Container>    </Section>
  );
}
