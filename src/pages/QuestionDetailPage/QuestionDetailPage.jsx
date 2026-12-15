import { Link, useLocation, useParams } from "react-router";
import { AnswerCard } from "../../features/questions/components/AnswerCard/AnswerCard";
import { QuestionDetails } from "../../features/questions/components/QuestionDetails/QuestionDetails";
import { QuestionHeader } from "../../features/questions/components/QuestionHeader/QuestionHeader";
import { useQuestion } from "../../features/questions/hooks/useQuestion";
import styles from "./QuestionDetailPage.module.css";

export function QuestionDetailPage() {

    const { id } = useParams();
    const location = useLocation();
    const listSearch = location.state?.listSearch ?? '';
    const listPath = { pathname: '/', search: listSearch };
    const { question, isLoading, isError, isNotFound } = useQuestion(id);

    if (isNotFound) return (
        <main className={styles.page}>
            <p className={styles.status}>Вопрос не найден</p>
            <Link className={styles.link} to={listPath}>Вернуться к списку вопросов</Link>
        </main>
    );
    if (isError) return (
        <main className={styles.page}>
            <p className={styles.status}>Не удалось загрузить вопрос</p>
            <Link className={styles.link} to={listPath}>Вернуться к списку вопросов</Link>
        </main>);
    if (isLoading) return <main className={styles.page}><p className={styles.status}>Загрузка вопроса...</p></main>;

    return (
        <main className={styles.page}>
            <Link className={styles.back} to={listPath}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M12.5 4L6.5 10L12.5 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Назад
            </Link>
            <div className={styles.columns}>
                <div className={styles.content}>
                    <QuestionHeader title={question.title} description={question.description}/>
                    <AnswerCard title="Краткий ответ" html={question.shortAnswer}/>
                    <AnswerCard title="Развёрнутый ответ" html={question.longAnswer} collapsible/>
                </div>
                <QuestionDetails
                    rating={question.rating}
                    complexity={question.complexity}
                    skills={question.skills}
                    keywords={question.keywords}
                    author={question.author}
                />
            </div>
        </main>
    )
}
