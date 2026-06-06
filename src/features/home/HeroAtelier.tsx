import { Link } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import { Reveal } from "../../components/ui/Reveal";
import { useParallaxOffset } from "../../lib/useScrollProgress";
import styles from "./HeroAtelier.module.css";

export function HeroAtelier() {
  const { ref: heroRef, offset: bgOffset } = useParallaxOffset<HTMLElement>({
    maxOffset: 24,
    speed: 0.6,
  });

  return (
    <section
      id="hero-atelier"
      ref={heroRef}
      className={styles.hero}
      aria-label="Welcome to the atelier"
    >
      <div className={styles.media}>
        <img
          src="/images/hero/hero-main.jpg"
          alt="The Bermondsey atelier in warm natural light"
          className={styles.image}
          fetchPriority="high"
          style={{ transform: `translateY(${bgOffset * 0.5}px)` }}
        />
        <div className={styles.overlay} />
        <div
          className={styles.botanicalLayer}
          aria-hidden="true"
          style={{ transform: `translateY(${bgOffset * 0.55}px)` }}
        />
        <div className={styles.particles} aria-hidden="true">
          <span className={styles.particle} />
          <span className={styles.particle} />
          <span className={styles.particle} />
          <span className={styles.particle} />
          <span className={styles.particle} />
        </div>
        <div className={styles.waxGlow} aria-hidden="true" />
      </div>
      <Reveal className={styles.content}>
        <p className={styles.eyebrow}>Bermondsey · Since 2017</p>
        <h1 className={styles.title}>
          Close the door. <br /><span className={styles.titleLight}>Light one. <br /></span>{" "}
          <span className={styles.titleStay}>Stay a while.</span>
        </h1>
        <p className={styles.lead}>
          Small batches. Natural soy wax. Botanicals gathered across Europe.
        </p>
        <div className={styles.actions}>
          <Link to="/shop">
            <Button>Explore the collection</Button>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
