import { Route, Routes } from "react-router"
import { QuestionsPage } from "./pages/QuestionsPage/QuestionsPage"
import { NotFoundPage } from "./pages/NotFoundPage/NotFoundPage"
import { QuestionDetailPage } from "./pages/QuestionDetailPage/QuestionDetailPage"

function App() {

  return (
    <Routes>
      <Route path="/" element={<QuestionsPage/>} />
      <Route path="/questions/:id" element={<QuestionDetailPage/>}/>
      <Route path="*" element={<NotFoundPage/>}/>
    </Routes>
  )
}

export default App
