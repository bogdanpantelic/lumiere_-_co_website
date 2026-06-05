import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { useCart, resolveCartLine } from "./CartContext";
import { formatPrice } from "../../lib/formatPrice";
import { lockBodyScroll, unlockBodyScroll } from "../../lib/bodyScrollLock";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import { Button } from "../../components/ui/Button";
import styles from "./CartDrawer.module.css";

const FOCUSABLE =
  'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const EXIT_MS = 350;

export function CartDrawer() {
  const { lines, itemCount, subtotalGbp, isOpen, closeCart, removeItem } =
    useCart();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isRendered, setIsRendered] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const resolvedLines = lines
    .map(resolveCartLine)
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const handleCheckout = useCallback(() => {
    if (itemCount === 0) return;
    window.alert(
      "Checkout preview — we will connect to live payments when the studio store launches.",
    );
  }, [itemCount]);

  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
      setIsExiting(false);
      return;
    }

    if (!isRendered) return;

    if (prefersReducedMotion) {
      setIsRendered(false);
      setIsExiting(false);
      return;
    }

    setIsExiting(true);
    const timeout = window.setTimeout(() => {
      setIsRendered(false);
      setIsExiting(false);
    }, EXIT_MS);

    return () => window.clearTimeout(timeout);
  }, [isOpen, isRendered, prefersReducedMotion]);

  useEffect(() => {
    if (!isRendered) {
      unlockBodyScroll();
      return;
    }

    lockBodyScroll();
    return () => unlockBodyScroll();
  }, [isRendered]);

  useEffect(() => {
    if (isOpen && isRendered && !isExiting) {
      closeRef.current?.focus();
    }
  }, [isOpen, isRendered, isExiting]);

  useEffect(() => {
    if (!isRendered || isExiting) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeCart();
        return;
      }

      if (e.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((el) => !el.hasAttribute("disabled"));

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isRendered, isExiting, closeCart]);

  useEffect(() => {
    if (isRendered || isOpen) return;
    document.getElementById("cart-trigger")?.focus();
  }, [isRendered, isOpen]);

  if (!isRendered) return null;

  return createPortal(
    <div className={styles.root}>
      <button
        type="button"
        className={`${styles.backdrop} ${isExiting ? styles.backdropExiting : ""}`.trim()}
        aria-label="Close bag"
        onClick={closeCart}
        tabIndex={isExiting ? -1 : 0}
      />
      <div
        ref={panelRef}
        id="cart-drawer"
        className={`${styles.panel} ${isExiting ? styles.panelExiting : ""}`.trim()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        aria-hidden={isExiting}
      >
        <header className={styles.header}>
          <h2 id="cart-drawer-title" className={styles.title}>
            Your bag
          </h2>
          <button
            ref={closeRef}
            type="button"
            className={styles.close}
            onClick={closeCart}
            aria-label="Close bag"
            tabIndex={isExiting ? -1 : 0}
          >
            ×
          </button>
        </header>

        {resolvedLines.length === 0 ? (
          <div className={styles.empty}>
            <p>Your bag is empty.</p>
            <Link to="/shop" className={styles.shopLink} onClick={closeCart}>
              Explore the collection
            </Link>
          </div>
        ) : (
          <>
            <ul className={styles.list}>
              {resolvedLines.map(({ line, product }) => (
                <li key={product.id} className={styles.line}>
                  <Link
                    to={`/shop/${product.slug}`}
                    className={styles.thumb}
                    onClick={closeCart}
                    tabIndex={isExiting ? -1 : 0}
                  >
                    <img src={product.image} alt={product.imageAlt} />
                  </Link>
                  <div className={styles.lineBody}>
                    <Link
                      to={`/shop/${product.slug}`}
                      className={styles.lineName}
                      onClick={closeCart}
                      tabIndex={isExiting ? -1 : 0}
                    >
                      {product.name}
                    </Link>
                    <p className={styles.lineMeta}>
                      {formatPrice(product.priceGbp)}
                      {line.quantity > 1 && (
                        <span className={styles.qty}> × {line.quantity}</span>
                      )}
                    </p>
                    <button
                      type="button"
                      className={styles.remove}
                      onClick={() => removeItem(product.id)}
                      tabIndex={isExiting ? -1 : 0}
                    >
                      Remove
                    </button>
                  </div>
                  <p className={styles.lineTotal}>
                    {formatPrice(product.priceGbp * line.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <footer className={styles.footer}>
              <div className={styles.subtotalRow}>
                <span>Subtotal</span>
                <span>{formatPrice(subtotalGbp)}</span>
              </div>
              <p className={styles.shippingNote}>
                Shipping calculated at checkout.
              </p>
              <Button
                type="button"
                className={styles.checkout}
                onClick={handleCheckout}
                disabled={itemCount === 0 || isExiting}
              >
                Proceed to checkout
              </Button>
              <button
                type="button"
                className={styles.continue}
                onClick={closeCart}
                tabIndex={isExiting ? -1 : 0}
              >
                Continue shopping
              </button>
            </footer>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}
