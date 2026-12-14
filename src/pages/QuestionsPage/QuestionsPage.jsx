import { FiltersPanel } from "../../features/filters/components/FiltersPanel/FiltersPanel";
import { QuestionsSection } from "../../features/questions/components/QuestionsSection/QuestionsSection";
import { useQuestions } from "../../features/questions/hooks/useQuestions";
import styles from "./QuestionsPage.module.css";
import { useSearchParams } from "react-router";
import { parseUrlParams } from "../../features/filters/lib/parseUrlParams";
import { buildUrlParams } from "../../features/filters/lib/buildUrlParams";
import { useMemo } from "react";


export function QuestionsPage() {

    const [searchParams, setSearchParams] = useSearchParams();
    const { filters, page } = useMemo(() => parseUrlParams(searchParams), [searchParams]);
    const {isLoading, isError, questions, totalPages} = useQuestions(page, filters);

    const handleFiltersChange = (key, value) => {
        setSearchParams(prev => {
            const current = parseUrlParams(prev).filters;

            return buildUrlParams({
                ...current,
                [key]: value
            }, 1);
        }, { replace: key === 'search' });
    }

    const handlePageChange = (newPage) => {
        setSearchParams(prev => {
            return buildUrlParams(parseUrlParams(prev).filters, newPage);
        });
    }

    return (
        <main className={styles.page}>
            <QuestionsSection 
                isLoading={isLoading} 
                isError={isError} 
                questions={questions} 
                totalPages={totalPages} 
                currentPage={page} 
                onPageChange={handlePageChange}
            />
            <FiltersPanel filters={filters} onFiltersChange={handleFiltersChange}/>
        </main>
    )
}
