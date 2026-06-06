import { Link } from "react-router-dom";
import { stockists } from "../../data/stockists";
import { footerNav, legalNav } from "../../data/nav";
import styles from "./StockistFooter.module.css";

export function StockistFooter() {
  return (
    <footer className={styles.footer}>
      <figure className={styles.studio}>
        <img
          src="/images/footer/footer-studio.jpg"
          alt="The Lumière atelier window at dusk, warm candlelight glowing inside the Bermondsey studio."
          loading="lazy"
          decoding="async"
        />
      </figure>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <p className={styles.logo}>Lumière & Co.</p>
          <p className={styles.tagline}>
            Hand-poured in Bermondsey since 2017.
          </p>
          <p className={styles.sustainability}>
            Natural soy wax. Cotton wicks. European botanicals. Recyclable
            packaging — no plastic fill.
          </p>
          <a
            href="https://instagram.com"
            className={styles.social}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        </div>

        <div className={styles.column}>
          <h2 className={styles.columnTitle}>Stockists</h2>
          <ul className={styles.stockistList}>
            {stockists.map((s) => (
              <li key={s.name}>
                <span className={styles.stockistName}>{s.name}</span>
                <span className={styles.stockistCity}>
                  {s.city}, {s.region}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.column}>
          <h2 className={styles.columnTitle}>Explore</h2>
          <ul className={styles.linkList}>
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link to={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.column}>
          <h2 className={styles.columnTitle}>Legal</h2>
          <ul className={styles.linkList}>
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link to={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className={styles.copyright}>
        © {new Date().getFullYear()} Lumière & Co. All rights reserved.
      </p>
    </footer>
  );
}
