import { useEffect, useRef, useState } from "react";
import type { ProductImage } from "../../types/product";
import styles from "./ProductGallery.module.css";

interface ProductGalleryProps {
  images: ProductImage[];
}

export function ProductGallery({ images }: ProductGalleryProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onScroll = () => {
      const slideWidth = track.clientWidth;
      if (slideWidth === 0) return;
      const index = Math.round(track.scrollLeft / slideWidth);
      setActiveIndex(Math.min(index, images.length - 1));
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [images.length]);

  const scrollTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: index * track.clientWidth, behavior: "smooth" });
  };

  return (
    <div className={styles.gallery}>
      <ul
        ref={trackRef}
        className={styles.mobileTrack}
        aria-label="Product images"
      >
        {images.map((image, index) => (
          <li key={`${image.src}-${index}`} className={styles.mobileSlide}>
            <img src={image.src} alt={image.alt} />
          </li>
        ))}
      </ul>

      {images.length > 1 && (
        <div className={styles.dots} role="tablist" aria-label="Image gallery">
          {images.map((image, index) => (
            <button
              key={`dot-${image.src}-${index}`}
              type="button"
              role="tab"
              className={`${styles.dot} ${index === activeIndex ? styles.dotActive : ""}`.trim()}
              aria-selected={index === activeIndex}
              aria-label={`View image ${index + 1} of ${images.length}`}
              onClick={() => scrollTo(index)}
            />
          ))}
        </div>
      )}

      <div className={styles.desktopGrid} aria-hidden="true">
        {images.map((image, index) => (
          <figure
            key={`desktop-${image.src}-${index}`}
            className={index === 0 ? styles.lead : styles.secondary}
          >
            <img src={image.src} alt={image.alt} />
          </figure>
        ))}
      </div>
    </div>
  );
}
