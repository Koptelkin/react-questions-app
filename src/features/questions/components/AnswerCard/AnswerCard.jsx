import { useEffect, useId, useRef, useState } from "react";
import { AnswerContent } from "../AnswerContent/AnswerContent";
import styles from "./AnswerCard.module.css";

const COLLAPSED_HEIGHT = 660;

export function AnswerCard({ title, html, collapsible = false }) {

    const [isExpanded, setIsExpanded] = useState(false);
    const [isOverflowing, setIsOverflowing] = useState(false);
    const contentRef = useRef(null);
    const contentId = useId();

    useEffect(() => {
        if (!collapsible) return;

        const content = contentRef.current;
        const observer = new ResizeObserver(() => {
            setIsOverflowing(content.offsetHeight > COLLAPSED_HEIGHT);
        });
        observer.observe(content);

        return () => observer.disconnect();
    }, [collapsible]);

    const isCollapsed = collapsible && !isExpanded;

    return (
        <section className={styles.card}>
            <h2 className={styles.title}>{title}</h2>
            <div
                className={isCollapsed && isOverflowing ? `${styles.clip} ${styles.faded}` : styles.clip}
                id={contentId}
                style={isCollapsed ? { maxHeight: COLLAPSED_HEIGHT } : undefined}
            >
                <div ref={contentRef}>
                    <AnswerContent html={html}/>
                </div>
            </div>
            {collapsible && isOverflowing &&
                <button
                    className={styles.toggle}
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={contentId}
                    onClick={() => setIsExpanded(prev => !prev)}
                >
                    {isExpanded ? 'Свернуть' : 'Развернуть'}
                    <svg className={styles.chevron} aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </button>}
        </section>
    )
}
