import placeholder from "../../../../assets/question-icon.png";
import styles from "./QuestionHeader.module.css";

export function QuestionHeader({ title, description }) {
    return (
        <header className={styles.header}>
            <img className={styles.image} src={placeholder} alt="" width="160" height="160"/>
            <div className={styles.text}>
                <h1 className={styles.title}>{title}</h1>
                {description && <p className={styles.description}>{description}</p>}
            </div>
        </header>
    )
}
