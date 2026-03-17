export type SwipeChoice="no"|"yes"|"love";
export type WardrobeItem={id:string;name:string;category:string;color:string;brand?:string;status:"wear"|"wash"|"dry_clean"|"repair"|"sell"|"swap"|"donate";image:string;};
const SWIPES_KEY="reloom_swipes"; const ITEMS_KEY="reloom_items";
export function loadSwipes(){try{return JSON.parse(localStorage.getItem(SWIPES_KEY)||"{}")}catch{return {}}}
export function saveSwipe(id:string,choice:SwipeChoice){const current=loadSwipes(); current[id]=choice; localStorage.setItem(SWIPES_KEY,JSON.stringify(current));}
export function loadItems():WardrobeItem[]{try{return JSON.parse(localStorage.getItem(ITEMS_KEY)||"[]")}catch{return []}}
export function saveItem(item:WardrobeItem){const items=loadItems(); items.unshift(item); localStorage.setItem(ITEMS_KEY,JSON.stringify(items));}
