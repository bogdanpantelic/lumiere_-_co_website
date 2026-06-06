import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { mainNav } from "../../data/nav";
import { useCart } from "../../features/cart/CartContext";
import { AmbientSoundToggle } from "../../features/ambient/AmbientSoundToggle";
import styles from "./Header.module.css";

export function Header() {
  const { itemCount, isOpen, openCart } = useCart();
  const liveRef = useRef<HTMLSpanElement>(null);
  const prevCount = useRef(itemCount);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (itemCount === prevCount.current) return;
    prevCount.current = itemCount;
    if (!liveRef.current) return;
    liveRef.current.textContent =
      itemCount === 0
        ? "Bag is empty"
        : `${itemCount} ${itemCount === 1 ? "item" : "items"} in bag`;
  }, [itemCount]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === "/";

  useEffect(() => {
    if (!isHome) {
      setPastHero(false);
      return;
    }

    let observer: IntersectionObserver | null = null;
    let rafId = 0;

    const observeHero = () => {
      const hero = document.getElementById("hero-atelier");
      if (!hero) return false;

      observer = new IntersectionObserver(
        ([entry]) => {
          setPastHero(
            !entry.isIntersecting && entry.boundingClientRect.top < 0,
          );
        },
        { threshold: 0 },
      );
      observer.observe(hero);
      return true;
    };

    if (!observeHero()) {
      rafId = requestAnimationFrame(() => observeHero());
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [isHome, location.pathname]);

  return (
    <header
      className={[
        styles.header,
        isHome && styles.headerOverlay,
        isHome && pastHero && styles.headerPastHero,
      ]
        .filter(Boolean)
        .join(" ")}
    >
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

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.menuToggle}
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            Menu
          </button>
          <AmbientSoundToggle />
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
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav"
            className={styles.mobileNav}
            aria-label="Mobile"
          >
            <ul className={styles.mobileNavList}>
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} onClick={() => setMenuOpen(false)}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <span ref={liveRef} className="sr-only" aria-live="polite" />
      </ContainerInner>
    </header>
  );
}

function ContainerInner({ children }: { children: ReactNode }) {
  return <div className={styles.inner}>{children}</div>;
}
