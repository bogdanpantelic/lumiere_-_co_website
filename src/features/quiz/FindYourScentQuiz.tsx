import { Container } from "../../components/ui/Container";
import { Section } from "../../components/ui/Section";
import { QuizFlow } from "./QuizFlow";
import styles from "./FindYourScentQuiz.module.css";

export function FindYourScentQuiz() {
  return (
    <Section id="find-your-scent">
      <Container narrow>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Find your scent</p>
          <h2>Which candle suits you?</h2>
          <p className={styles.intro}>
            Five quiet questions. One recommendation from the atelier.
          </p>
        </header>
        <QuizFlow />
      </Container>
    </Section>
  );
}
