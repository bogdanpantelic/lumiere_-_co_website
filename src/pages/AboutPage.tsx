import { LongFormArticle } from "../components/content/LongFormArticle";
import { StockistFooter } from "../components/layout/StockistFooter";
import { aboutContent } from "../data/about";

export function AboutPage() {
  return (
    <>
      <LongFormArticle
        eyebrow={aboutContent.eyebrow}
        title={aboutContent.title}
        intro={aboutContent.paragraphs}
      />
      <StockistFooter />
    </>
  );
}
