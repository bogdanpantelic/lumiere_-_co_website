import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { mainNav } from "../../data/nav";
import { useCart } from "../../features/cart/CartContext";
import styles from "./Header.module.css";

export function Header() {
  const { itemCount, isOpen, openCart } = useCart();
  const liveRef = useRef<HTMLSpanElement>(null);
  const prevCount = useRef(itemCount);

  useEffect(() => {
    if (itemCount === prevCount.current) return;
    prevCount.current = itemCount;
    if (!liveRef.current) return;
    liveRef.current.textContent =
      itemCount === 0
        ? "Bag is empty"
        : `${itemCount} ${itemCount === 1 ? "item" : "items"} in bag`;
  }, [itemCount]);

  return (
    <header className={styles.header}>
      <ContainerInner>
        <Link to="/" className={styles.logo}>
          Lumière <span className={styles.amp}>&</span> Co.
        </Link>
        <nav className={styles.nav} aria-label="Main">
          <ul className={styles.navList}>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link to={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <button
          id="cart-trigger"
          type="button"
          className={styles.cart}
          onClick={openCart}
          aria-expanded={isOpen}
          aria-controls="cart-drawer"
          aria-label={`Bag, ${itemCount} items`}
        >
          Bag
          {itemCount > 0 && (
            <span className={styles.cartCount} aria-hidden="true">
              {itemCount}
            </span>
          )}
        </button>
        <span ref={liveRef} className="sr-only" aria-live="polite" />
      </ContainerInner>
    </header>
  );
}

function ContainerInner({ children }: { children: ReactNode }) {
  return <div className={styles.inner}>{children}</div>;
}
