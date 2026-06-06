import { Link } from "react-router-dom";
import { products } from "../../data/products";
import { findIngredient } from "../../data/ingredients";
import { useCart } from "../cart/CartContext";
import { formatPrice } from "../../lib/formatPrice";
import { Container } from "../../components/ui/Container";
import { Section } from "../../components/ui/Section";
import { Button } from "../../components/ui/Button";
import { Reveal } from "../../components/ui/Reveal";
import { IngredientPopover } from "../../components/ui/IngredientPopover";
import { collectionContent } from "../../data/collection";
import styles from "./CollectionGrid.module.css";

interface CollectionGridProps {
  limit?: number;
  showClosing?: boolean;
}

function ScentNote({ note, light }: { note: string; light?: boolean }) {
  const ingredient = findIngredient(note);
  if (ingredient) {
    return (
      <IngredientPopover
        ingredient={ingredient}
        triggerClassName={light ? styles.noteTriggerLight : undefined}
      >
        {note}
      </IngredientPopover>
    );
  }
  return <>{note}</>;
}

function NoteList({ notes, light }: { notes: string[]; light?: boolean }) {
  return (
    <>
      {notes.map((note, i) => (
        <span key={note}>
          {i > 0 && ", "}
          <ScentNote note={note} light={light} />
        </span>
      ))}
    </>
  );
}

export function CollectionGrid({ limit, showClosing }: CollectionGridProps) {
  const { addItem } = useCart();
  const items = limit ? products.slice(0, limit) : products;

  return (
    <Section id="collection">
      <Container>
        <Reveal as="header" className={styles.header}>
          <p className={styles.eyebrow}>The collection</p>
          <h2>{collectionContent.gridTitle}</h2>
          <p className={styles.intro}>{collectionContent.gridIntro}</p>
        </Reveal>
        <ul className={styles.grid}>
          {items.map((product, index) => (
            <Reveal as="li" key={product.id} className={styles.card} delay={index * 60}>
              <div className={styles.imageWrap}>
                <Link to={`/shop/${product.slug}`} tabIndex={-1} aria-hidden="true">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    loading="lazy"
                    className={styles.image}
                  />
                </Link>
                <div className={styles.overlay}>
                  <p className={styles.notesTitle}>Notes</p>
                  <ul className={styles.notesList}>
                    <li>
                      <span>Top</span>{" "}
                      <NoteList notes={product.scentNotes.top} />
                    </li>
                    <li>
                      <span>Heart</span>{" "}
                      <NoteList notes={product.scentNotes.heart} />
                    </li>
                    <li>
                      <span>Base</span>{" "}
                      <NoteList notes={product.scentNotes.base} />
                    </li>
                  </ul>
                </div>
                <div className={styles.mobileNotes}>
                  <p>
                    <span>Top</span>{" "}
                    <NoteList notes={product.scentNotes.top} light />
                    {" · "}
                    <span>Heart</span>{" "}
                    <NoteList notes={product.scentNotes.heart} light />
                  </p>
                </div>
                <Button
                  type="button"
                  className={styles.quickAdd}
                  onClick={() => addItem(product.id)}
                  aria-label={`Add ${product.name} to bag`}
                >
                  Add to bag
                </Button>
              </div>
              <div className={styles.meta}>
                <Link to={`/shop/${product.slug}`} className={styles.name}>
                  <h3>{product.name}</h3>
                </Link>
                <p className={styles.tagline}>{product.tagline}</p>
                <p className={styles.price}>{formatPrice(product.priceGbp)}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        {showClosing && (
          <Reveal className={styles.closing}>
            <p>{collectionContent.closing}</p>
          </Reveal>
        )}
        {!showClosing && (
          <Reveal className={styles.footer}>
            <Link to="/shop" className={styles.viewAll}>
              View full collection
            </Link>
          </Reveal>
        )}
      </Container>
    </Section>
  );
}
