import { useParams } from "react-router"

export function QuestionDetailPage() {

    const { id } = useParams();

    return (
        <>
            <p>{`Страница конкретного вопроса с id: ${id}`}</p>
        </>
    )
}