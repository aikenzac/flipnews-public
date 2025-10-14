import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import FlipCard from '../components/FlipCard'
import Skeleton from '../components/Skeleton'
import Toast from '../components/Toast'
import { useStore } from '../store'
import { loadRSS } from '../services/rss'
import { loadImages } from '../services/images'
import { loadSocial } from '../services/social'

function withTimeout<T>(p: Promise<T>, ms = 7000) {
  return Promise.race<T>([
    p,
    new Promise<T>((_, rej) => setTimeout(() => rej(new Error('Délai dépassé (timeout)')), ms)) as any,
  ])
}

export default function Home() {
  const { feeds, cards, setCards, loading, setLoading, error, setError, query, theme } = useStore()

  useEffect(() => {
    const root = document.documentElement
    theme === 'dark' ? root.classList.add('dark') : root.classList.remove('dark')
  }, [theme])

  useEffect(() => {
    (async () => {
      setLoading(true)
      setError(undefined)
      try {
        const [news, imgs, social] = await withTimeout(
          Promise.all([loadRSS(feeds), loadImages(), loadSocial()]),
          7000
        )
        const merged = [...imgs, ...social, ...news].sort(
          (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        )
        setCards(merged)
      } catch (e: any) {
        setError(e?.message || 'Erreur de chargement')
        setCards([]) // pour déclencher l’état vide
      } finally {
        setLoading(false)
      }
    })()
  }, [feeds.join('|')])

  const filtered = cards.filter((c) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return c.title.toLowerCase().includes(q) || c.source.toLowerCase().includes(q)
  })
  const isEmpty = !loading && filtered.length === 0

  return (
    <div>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-6 flex gap-6">
        <Sidebar />
        <section className="flex-1">
          {loading && <Skeleton />}
          {isEmpty && (
            <div className="glass border rounded-2xl p-6 text-gray-600 dark:text-gray-300 dark:border-gray-800">
              Aucun article chargé. Vérifie les flux ou ta connexion.
            </div>
          )}
          {!loading && !isEmpty && (
            <div className="flip-snap flex gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 xl:grid-cols-3 md:overflow-visible">
              {filtered.map((c) => (
                <div key={c.id}>
                  <FlipCard c={c} />
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
      {error && <Toast text={error} onClose={() => useStore.getState().setError(undefined)} />}
    </div>
  )
}
