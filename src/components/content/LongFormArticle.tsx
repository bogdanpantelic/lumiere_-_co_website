import { Container } from "../ui/Container";
import { Section } from "../ui/Section";
import styles from "./LongFormArticle.module.css";

export interface LongFormSection {
  title?: string;
  body: string | string[];
}

interface LongFormArticleProps {
  eyebrow: string;
  title: string;
  intro?: string[];
  sections?: LongFormSection[];
}

function renderBody(body: string | string[]) {
  const paragraphs = Array.isArray(body) ? body : [body];
  return paragraphs.map((paragraph) => <p key={paragraph.slice(0, 32)}>{paragraph}</p>);
}

export function LongFormArticle({
  eyebrow,
  title,
  intro,
  sections,
}: LongFormArticleProps) {
  return (
    <Section>
      <Container narrow>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1 className={styles.title}>{title}</h1>
        {intro && intro.length > 0 && (
          <div className={styles.intro}>{intro.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}</div>
        )}
        {sections && sections.length > 0 && (
          <div className={styles.sections}>
            {sections.map((section) => (
              <article key={section.title ?? section.body.toString().slice(0, 32)} className={styles.section}>
                {section.title && <h2 className={styles.sectionTitle}>{section.title}</h2>}
                <div className={styles.sectionBody}>{renderBody(section.body)}</div>
              </article>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
