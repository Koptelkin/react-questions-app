import { useId, useState } from "react";
import { QuestionMeta } from "../QuestionMeta/QuestionMeta";
import { AnswerContent } from "../AnswerContent/AnswerContent";
import styles from "./QuestionItem.module.css";
import { Link, useLocation } from "react-router";

export function QuestionItem({ id, title, answer, rating, complexity }) {

    const [isOpen, setIsOpen] = useState(false);
    const questionInfoId = useId();
    const location = useLocation();

    return (
        <li className={styles.item}>
            <h3 className={styles.heading}>
                <button
                    className={styles.toggle}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={questionInfoId}
                    onClick={() => setIsOpen(prev => !prev)}
                >
                    <span className={styles.title}>{title}</span>
                    <svg className={styles.chevron} aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </button>
            </h3>
            <div className={styles.body} id={questionInfoId} hidden={!isOpen}>
                <QuestionMeta rating={rating} complexity={complexity}/>
                <AnswerContent html={answer} className={styles.answer}/>
                <Link to={`/questions/${id}`} state={{ listSearch: location.search }}>
                    Подробнее<span className="visually-hidden">: {title}</span>
                </Link>
            </div>
        </li>
    )
}