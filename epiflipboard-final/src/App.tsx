import Home from './pages/Home'
import MyMagazine from './pages/MyMagazine'
import { useStore } from './store'
export default function App(){ const tab=useStore(s=>s.tab); return tab==='magazine'?<MyMagazine/>:<Home/> }
