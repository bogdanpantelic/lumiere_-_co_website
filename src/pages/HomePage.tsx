import { HeroAtelier } from "../features/home/HeroAtelier";
import { StoryWithGallery } from "../features/story/StoryWithGallery";
import { CollectionGrid } from "../features/catalog/CollectionGrid";
import { SeasonalDropCountdown } from "../features/seasonal/SeasonalDropCountdown";
import { ProcessJourney } from "../features/story/ProcessJourney";
import { WorkshopCalendarMock } from "../features/workshops/WorkshopCalendarMock";
import { TestimonialNotes } from "../features/social/TestimonialNotes";
import { NewsletterOffer } from "../features/newsletter/NewsletterOffer";
import { StockistFooter } from "../components/layout/StockistFooter";

export function HomePage() {
  return (
    <>
      <HeroAtelier />
      <StoryWithGallery />
      <CollectionGrid limit={6} />
      <SeasonalDropCountdown />
      <ProcessJourney />
      <WorkshopCalendarMock compact />
      <TestimonialNotes />
      <NewsletterOffer offer="percent_off" />
      <StockistFooter />
    </>
  );
}
