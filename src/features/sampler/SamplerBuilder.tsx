import { useState } from "react";
import { getSamplerEligibleProducts } from "../../data/products";
import { SAMPLER_PRICE_GBP, SAMPLER_SCENT_COUNT } from "../../data/sampler";
import { useCart } from "../cart/CartContext";
import { formatPrice } from "../../lib/formatPrice";
import { Container } from "../../components/ui/Container";
import { Section } from "../../components/ui/Section";
import { Button } from "../../components/ui/Button";
import styles from "./SamplerBuilder.module.css";

export function SamplerBuilder() {
  const { addSampler } = useCart();
  const eligible = getSamplerEligibleProducts();
  const [selected, setSelected] = useState<string[]>([]);

  const toggleScent = (productId: string) => {
    setSelected((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= SAMPLER_SCENT_COUNT) return prev;
      return [...prev, productId];
    });
  };

  const handleAdd = () => {
    if (selected.length !== SAMPLER_SCENT_COUNT) return;
    addSampler(selected);
    setSelected([]);
  };

  return (
    <Section id="sampler">
      <Container>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Scent sampler</p>
          <h2>Build your own trio</h2>
          <p className={styles.intro}>
            Choose three votive scents from the collection. We pour each by hand
            and box them in kraft gift packaging — {formatPrice(SAMPLER_PRICE_GBP)}.
          </p>
        </header>

        <p className={styles.count} aria-live="polite">
          {selected.length} of {SAMPLER_SCENT_COUNT} selected
        </p>

        {selected.length > 0 && (
          <ul className={styles.chips} aria-label="Selected scents">
            {selected.map((id) => {
              const product = eligible.find((p) => p.id === id);
              if (!product) return null;
              return (
                <li key={id}>
                  <button
                    type="button"
                    className={styles.chip}
                    onClick={() => toggleScent(id)}
                  >
                    {product.name}
                    <span aria-hidden="true"> ×</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <ul className={styles.grid}>
          {eligible.map((product) => {
            const isSelected = selected.includes(product.id);
            const isDisabled =
              !isSelected && selected.length >= SAMPLER_SCENT_COUNT;
            return (
              <li key={product.id}>
                <button
                  type="button"
                  className={`${styles.scentCard} ${isSelected ? styles.scentCardSelected : ""}`.trim()}
                  onClick={() => toggleScent(product.id)}
                  disabled={isDisabled}
                  aria-pressed={isSelected}
                >
                  <img src={product.image} alt="" />
                  <span className={styles.scentName}>{product.name}</span>
                  <span className={styles.scentTagline}>{product.tagline}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className={styles.actions}>
          <Button
            type="button"
            onClick={handleAdd}
            disabled={selected.length !== SAMPLER_SCENT_COUNT}
          >
            Add sampler to bag
          </Button>
        </div>
      </Container>
    </Section>
  );
}
