import styles from "./QuestionMeta.module.css";

// variant="details" — страница вопроса: сначала сложность, плашки ближе друг к другу
export function QuestionMeta({ rating, complexity, variant = "list" }) {

    const isDetails = variant === "details";
    const ratingPair = { term: "Рейтинг:", value: rating };
    const complexityPair = { term: "Сложность:", value: complexity };
    const pairs = isDetails ? [complexityPair, ratingPair] : [ratingPair, complexityPair];

    return (
        <dl className={isDetails ? `${styles.meta} ${styles.details}` : styles.meta}>
            {pairs.map(({ term, value }) =>
                <div className={styles.pair} key={term}>
                    <dt className={styles.term}>{term}</dt>
                    <dd className={styles.value}>{value}</dd>
                </div>)}
        </dl>
    )
}
