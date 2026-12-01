import { useEffect, useState } from 'react'

export default function App() {
  const [state, setState] = useState({ status: 'loading', recipes: [] })

  useEffect(() => {
    const controller = new AbortController()
    async function loadRecipes() {
      try {
        const response = await fetch('/api/recipes', { signal: controller.signal })
        if (!response.ok) throw new Error('Rezepte konnten nicht geladen werden')
        const recipes = await response.json()
        if (!Array.isArray(recipes)) throw new Error('Ungültige Antwort')
        setState({ status: 'success', recipes })
      } catch (error) {
        if (error.name !== 'AbortError') setState({ status: 'error', recipes: [] })
      }
    }
    loadRecipes()
    return () => controller.abort()
  }, [])

  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">Aus der Küche</p>
        <h1>Rezepte</h1>
      </header>
      <section aria-label="Rezeptübersicht" aria-live="polite">
        {state.status === 'loading' && <p className="message">Rezepte werden geladen …</p>}
        {state.status === 'error' && <p className="message" role="alert">Die Rezepte konnten nicht geladen werden. Bitte versuche es später erneut.</p>}
        {state.status === 'success' && state.recipes.length === 0 && <p className="message">Noch keine Rezepte vorhanden.</p>}
        {state.status === 'success' && state.recipes.length > 0 && (
          <ul className="recipe-list">
            {state.recipes.map((recipe) => (
              <li className="recipe" key={recipe.id}>
                <div>
                  <h2>{recipe.title}</h2>
                  {recipe.category && <p className="category">{recipe.category}</p>}
                </div>
                <p className="details">{recipe.time_in_minutes} Min. <span aria-hidden="true">·</span> {recipe.portions} {recipe.portions === 1 ? 'Portion' : 'Portionen'}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}
