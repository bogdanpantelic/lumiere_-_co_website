import { LongFormArticle } from "../components/content/LongFormArticle";
import { StockistFooter } from "../components/layout/StockistFooter";
import { provenanceContent } from "../data/provenance";

export function ProvenancePage() {
  return (
    <>
      <LongFormArticle
        eyebrow={provenanceContent.eyebrow}
        title={provenanceContent.title}
        intro={provenanceContent.intro}
        sections={provenanceContent.sections}
      />
      <StockistFooter />
    </>
  );
}
