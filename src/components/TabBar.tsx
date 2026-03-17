import { Link, useLocation } from "react-router-dom";
const items=[{to:"/home",label:"Home"},{to:"/swipe",label:"Swipe"},{to:"/wardrobe",label:"Szafa"},{to:"/profile",label:"Profil"}];
export function TabBar(){const location=useLocation(); return <nav className="tabs">{items.map(item=>{const active=location.pathname.startsWith(item.to); return <Link key={item.to} to={item.to} className={"tab"+(active?" active":"")}>{item.label}</Link>})}</nav>;}
