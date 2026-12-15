import { Link } from "react-router"

export function NotFoundPage() {
    
    return (
        <>
            <p>Ничего не найдено</p>
            <Link to="/">Вернуться на главную</Link>
        </>
    )
}