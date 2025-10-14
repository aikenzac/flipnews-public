import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import MagazineView from '../components/MagazineView'
import { useStore } from '../store'
import { useEffect } from 'react'
export default function MyMagazine(){ const theme=useStore(s=>s.theme); useEffect(()=>{ const root=document.documentElement; theme==='dark'?root.classList.add('dark'):root.classList.remove('dark') },[theme]); return (<div><Navbar/><main className="mx-auto max-w-7xl px-4 py-6 flex gap-6"><Sidebar/><section className="flex-1"><MagazineView/></section></main></div>) }
