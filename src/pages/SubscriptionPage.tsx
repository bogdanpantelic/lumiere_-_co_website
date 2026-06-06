import { LongFormArticle } from "../components/content/LongFormArticle";
import { StockistFooter } from "../components/layout/StockistFooter";
import { subscriptionContent } from "../data/subscription";

export function SubscriptionPage() {
  return (
    <>
      <LongFormArticle
        eyebrow={subscriptionContent.eyebrow}
        title={subscriptionContent.title}
        intro={subscriptionContent.intro}
        sections={subscriptionContent.sections}
      />
      <StockistFooter />
    </>
  );
}
