import { useEffect, useState } from "react";
import { fetchQuestion, NotFoundError } from "../api/fetchQuestion";

const isValidId = (id) => {
        return Number.isInteger(Number(id)) && Number(id) > 0
    }

export const useQuestion = (id) => {
    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);
    const [question, setQuestion] = useState(null);
    const [isNotFound, setIsNotFound] = useState(false);

    const hasValidId = isValidId(id);

    useEffect(() => {
        if (!hasValidId) return;

        const controller = new AbortController();

        const fetchData = async () => {
            setIsLoading(true);
            setIsError(false);
            setIsNotFound(false);

            try {
                const result = await fetchQuestion(id, controller.signal);
                setQuestion(result);
            } catch (error) {
                if (controller.signal.aborted) return;
                if (error instanceof NotFoundError) {
                    setIsNotFound(true)
                } else {
                    setIsError(true);
                }
            } finally {
                if (!controller.signal.aborted) setIsLoading(false);
            }
        }
        fetchData();

        return () => controller.abort();
    }, [id, hasValidId])

    return {
        question: hasValidId ? question : null,
        isLoading: hasValidId && isLoading,
        isError: hasValidId && isError,
        isNotFound: !hasValidId || isNotFound,
    };
}