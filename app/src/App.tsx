import { Route, Routes, useNavigate } from 'react-router-dom'
import { Screen } from './components/custom/Screen'
import { StateView } from './components/custom/StateView'
import { TopBar } from './components/custom/TopBar'
import { copy } from './content'
import { useDocumentTitle } from './lib/useDocumentTitle'
import { IngredientPage } from './pages/IngredientPage'
import { MainPage } from './pages/MainPage'
import { RecipePage } from './pages/RecipePage'
/**
 * 주소 규칙 (PRD 8장 상태 값: 선택한 월 · 식재료 · 레시피):
 *   /                          메인 (?month=1~12, 없으면 현재월)
 *   /ingredients/:ingredientId 식재료 상세
 *   /recipes/:recipeId         레시피 상세
 */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/ingredients/:ingredientId" element={<IngredientPage />} />
      <Route path="/recipes/:recipeId" element={<RecipePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

function NotFoundPage() {
  const navigate = useNavigate()
  useDocumentTitle(copy.documentTitle.notFound)
  return (
    <Screen>
      <TopBar fallbackTo="/" title={copy.appName} />
      <StateView
        kind="notFound"
        title={copy.state.notFoundTitle}
        body={copy.state.notFoundBody}
        actionLabel={copy.state.goMain}
        onAction={() => navigate('/')}
      />
    </Screen>
  )
}
