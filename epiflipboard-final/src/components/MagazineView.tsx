import { useStore } from '../store'
import FlipCard from './FlipCard'
export default function MagazineView(){ const fav=useStore(s=>s.favorites), list=Object.values(fav); if(list.length===0) return <div className="glass border rounded-2xl p-6 text-gray-600 dark:text-gray-300 dark:border-gray-800">Aucun article sauvegardé.</div>; return (<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">{list.map(c=><FlipCard key={c.id} c={c}/>)}</div>) }
