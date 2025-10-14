import { create } from 'zustand'
import type { Card } from './types'

type State = {
  cards: Card[]
  favorites: Record<string, Card>
  feeds: string[]
  theme: 'light'|'dark'
  tab: 'home'|'magazine'
  query: string
  loading: boolean
  error?: string
}
type Actions = {
  setCards: (c:Card[])=>void
  addFavorite: (c:Card)=>void
  removeFavorite: (id:string)=>void
  setFeeds: (f:string[])=>void
  addFeed: (u:string)=>void
  removeFeed: (u:string)=>void
  setTheme: (t:'light'|'dark')=>void
  setTab: (t:'home'|'magazine')=>void
  setQuery: (q:string)=>void
  setLoading: (v:boolean)=>void
  setError: (e?:string)=>void
}

const FEEDS_KEY='epiflip:feeds'
const FAV_KEY='epiflip:favs'
const THEME_KEY='epiflip:theme'

function loadJSON<T>(key:string, fallback:T):T {
  try { const raw = localStorage.getItem(key); return raw? JSON.parse(raw) as T : fallback }
  catch { return fallback }
}
function saveJSON(key:string, value:any){ localStorage.setItem(key, JSON.stringify(value)) }

export const useStore = create<State & Actions>((set,get)=>({
  cards: [],
  favorites: loadJSON<Record<string, Card>>(FAV_KEY, {}),
  feeds: loadJSON<string[]>(FEEDS_KEY, [
    'https://www.lemonde.fr/rss/une.xml',
    'https://feeds.reuters.com/reuters/topNews',
    'https://www.france24.com/fr/rss',
    'https://www.bbc.co.uk/feeds/rss/world.xml',
    'https://www.20minutes.fr/feeds/rss-une.xml',
    'https://www.theguardian.com/world/rss',
    'https://techcrunch.com/feed/',
  ]),
  theme: (()=> {
    const raw = localStorage.getItem(THEME_KEY)
    if (raw==='dark' || raw==='light') return raw as 'light'|'dark'
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })(),
  tab: 'home',
  query: '',
  loading: false,
  error: undefined,

  setCards: (c)=> set({ cards: c }),
  addFavorite: (c)=> { const fav = {...get().favorites, [c.id]: c}; saveJSON(FAV_KEY, fav); set({ favorites: fav }) },
  removeFavorite: (id)=> { const fav = {...get().favorites}; delete fav[id]; saveJSON(FAV_KEY, fav); set({ favorites: fav }) },
  setFeeds: (f)=> { saveJSON(FEEDS_KEY, f); set({ feeds: f }) },
  addFeed: (u)=> { const f = get().feeds; if(!f.includes(u)){ const nf=[...f,u]; saveJSON(FEEDS_KEY,nf); set({feeds:nf}) } },
  removeFeed: (u)=> { const nf = get().feeds.filter(x=>x!==u); saveJSON(FEEDS_KEY,nf); set({feeds:nf}) },
  setTheme: (t)=> { localStorage.setItem(THEME_KEY, t); set({ theme: t }) },
  setTab: (t)=> set({ tab: t }),
  setQuery: (q)=> set({ query: q }),
  setLoading: (v)=> set({ loading: v }),
  setError: (e)=> set({ error: e }),
}))
