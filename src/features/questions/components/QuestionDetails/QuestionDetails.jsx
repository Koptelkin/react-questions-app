import { Tag } from "../../../../shared/ui/Tag/Tag";
import { QuestionMeta } from "../QuestionMeta/QuestionMeta";
import styles from "./QuestionDetails.module.css";

export function QuestionDetails({ rating, complexity, skills, keywords, author }) {
    return (
        <aside className={styles.details}>
            <section>
                <h2 className={styles.label}>Уровень:</h2>
                <QuestionMeta rating={rating} complexity={complexity} variant="details"/>
            </section>
            {skills.length > 0 &&
                <section>
                    <h2 className={styles.label}>Навыки:</h2>
                    <ul className={styles.skills}>
                        {skills.map(skill => <li key={skill.id}><Tag>{skill.title}</Tag></li>)}
                    </ul>
                </section>}
            {keywords.length > 0 &&
                <section>
                    <h2 className={styles.label}>Ключевые слова:</h2>
                    <ul className={styles.keywords}>
                        {keywords.map((keyword, index) => <li key={index}>#{keyword}</li>)}
                    </ul>
                </section>}
            {author &&
                <p className={styles.author}>Автор: <span className={styles.authorName}>{author}</span></p>}
        </aside>
    )
}
