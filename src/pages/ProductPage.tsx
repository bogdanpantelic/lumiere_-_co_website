import { Link, useParams } from "react-router-dom";
import { getProductBySlug } from "../data/products";
import { useCart } from "../features/cart/CartContext";
import { formatPrice } from "../lib/formatPrice";
import { Container } from "../components/ui/Container";
import { Section } from "../components/ui/Section";
import { Button } from "../components/ui/Button";
import { ProductGallery } from "../features/catalog/ProductGallery";
import { StockistFooter } from "../components/layout/StockistFooter";
import styles from "./ProductPage.module.css";

export function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const { addItem } = useCart();
  const product = slug ? getProductBySlug(slug) : undefined;

  if (!product) {
    return (
      <>
        <Section>
          <Container narrow>
            <h1>Product not found</h1>
            <p>
              <Link to="/shop">Return to the collection</Link>
            </p>
          </Container>
        </Section>
        <StockistFooter />
      </>
    );
  }

  const gallery =
    product.gallery ?? [{ src: product.image, alt: product.imageAlt }];

  return (
    <>
      <Section>
        <Container>
          <div className={styles.layout}>
            <ProductGallery images={gallery} />
            <div className={styles.details}>
              <p className={styles.eyebrow}>The collection</p>
              <h1>{product.name}</h1>
              <p className={styles.tagline}>{product.tagline}</p>
              <p className={styles.price}>{formatPrice(product.priceGbp)}</p>
              {product.description && (
                <p className={styles.description}>{product.description}</p>
              )}

              <div className={styles.notes}>
                <h2>Scent notes</h2>
                <ul>
                  <li>
                    <span>Top</span> {product.scentNotes.top.join(", ")}
                  </li>
                  <li>
                    <span>Heart</span> {product.scentNotes.heart.join(", ")}
                  </li>
                  <li>
                    <span>Base</span> {product.scentNotes.base.join(", ")}
                  </li>
                </ul>
              </div>

              <Button
                type="button"
                className={styles.addButton}
                onClick={() => addItem(product.id)}
              >
                Add to bag
              </Button>
            </div>
          </div>
        </Container>
      </Section>
      <StockistFooter />
    </>
  );
}
