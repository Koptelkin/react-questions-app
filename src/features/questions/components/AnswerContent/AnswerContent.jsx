import styles from "./AnswerContent.module.css";

// Выводит уже очищенный HTML ответа (очистка — в адаптерах через sanitizeAnswer).
// className — для внешних отступов: их задаёт родитель, а не сам компонент
export const AnswerContent = ({ html, className }) => {
    return (
        <div
            className={className ? `${styles.answer} ${className}` : styles.answer}
            dangerouslySetInnerHTML={{__html: html}}
        />
    )
}
