import { styleCards } from "../mocks/styleCards";
import { loadItems, loadSwipes, saveSwipe, saveItem, type SwipeChoice, type WardrobeItem } from "./storage";
export async function getStyleCards(){return styleCards;}
export async function answerSwipe(id:string,choice:SwipeChoice){saveSwipe(id,choice);return{ok:true};}
export async function getStyleProfile(){const swipes=Object.values(loadSwipes()); const loves=swipes.filter(s=>s==="love").length; const yeses=swipes.filter(s=>s==="yes").length; const stronger=loves+yeses>3;
return {archetype:stronger?"Czekoladowy Smok":"Poranna Mgła",description:stronger?"Lubisz głębsze, wyraziste i bardziej charakterne zestawy. Ciągnie Cię do kontrastu, faktur i rzeczy z obecnością.":"Twój styl jest miękki, spokojny i otwarty. Najlepiej czujesz się w subtelniejszych, jaśniejszych i bardziej płynnych klimatach.",traits:stronger?["wyrazisty","ciepły","charakterny"]:["lekki","miękki","spokojny"],styleScore:42+loves*5+yeses*3,orderScore:18+loadItems().length*6,careScore:12,flowScore:9};}
export async function getWardrobeItems(){return loadItems();}
export async function createWardrobeItem(item:WardrobeItem){saveItem(item);return item;}
export async function getWardrobeItem(id:string){return loadItems().find(item=>item.id===id)??null;}
