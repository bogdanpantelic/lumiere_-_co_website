import { Link } from "react-router-dom";
import { Container } from "../../components/ui/Container";
import { Section } from "../../components/ui/Section";
import { Reveal } from "../../components/ui/Reveal";
import { useParallaxOffset } from "../../lib/useScrollProgress";
import styles from "./StoryWithGallery.module.css";

const galleryImages = [
  {
    id: "portrait",
    src: "/images/story/story-portrait.jpg",
    alt: "Élise Moreau in the Bermondsey studio",
    parallaxSpeed: 0.4,
  },
  {
    id: "atelier",
    src: "/images/story/story-atelier.jpg",
    alt: "The Bermondsey atelier work space",
    parallaxSpeed: 0.25,
  },
  {
    id: "collection",
    src: "/images/story/product-collection-flat.jpg",
    alt: "Botanical candle collection arranged on linen",
    parallaxSpeed: 0.55,
  },
];

function GalleryFigure({
  src,
  alt,
  parallaxSpeed,
  className,
}: {
  src: string;
  alt: string;
  parallaxSpeed: number;
  className?: string;
}) {
  const { ref, offset } = useParallaxOffset<HTMLElement>({
    maxOffset: 12,
    speed: parallaxSpeed,
  });

  return (
    <figure ref={ref} className={className}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ transform: `translateY(${offset}px)` }}
      />
    </figure>
  );
}

export function StoryWithGallery() {
  return (
    <Section id="our-story">
      <Container>
        <div className={styles.grid}>
          <Reveal className={styles.copy}>
            <p className={styles.eyebrow}>Our story</p>
            <h2>Élise & the Bermondsey atelier</h2>
            <p>
              French-born maker Élise Moreau founded Lumière in 2017 after years
              of training in Grasse and London. Every candle is poured by hand in
              our Bermondsey studio — never outsourced, never rushed.
            </p>
            <p>
              We source soy wax from certified growers, cotton wicks from family
              mills, and botanicals from small farms and foragers across
              Europe. The story is in the materials.
            </p>
            <Link to="/about" className={styles.link}>
              Read our story
            </Link>
          </Reveal>
          <Reveal className={styles.gallery} delay={120}>
            {galleryImages.map((img) => (
              <GalleryFigure
                key={img.id}
                src={img.src}
                alt={img.alt}
                parallaxSpeed={img.parallaxSpeed}
                className={`${styles.figure} ${
                  img.id === "portrait" ? styles.figureLead : ""
                }`.trim()}
              />
            ))}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
