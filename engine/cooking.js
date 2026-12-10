import {advance} from "./clock.js";
import {gainSkill,skill} from "./skills.js?v=054";
import {gainXP} from "./player.js";
export const meals={turnip_soup:{name:"Turnip soup",needs:{turnip:2,herbs:1},sell:42,level:1},berry_compote:{name:"Berry compote",needs:{berries:3},sell:30,level:1},herb_carp:{name:"Herb-roasted carp",needs:{pond_carp:1,herbs:1},sell:38,level:1},vegetable_stew:{name:"Vegetable stew",needs:{carrot:1,potato:1,turnip:1},sell:62,level:2},herb_omelette:{name:"Herb omelette",needs:{egg:2,herbs:1},sell:42,level:2},grilled_perch:{name:"Grilled perch",needs:{perch:1,potato:1},sell:65,level:3},strawberry_jam:{name:"Strawberry jam",needs:{strawberry:2},sell:68,level:3}};
export const kitchen={id:"kitchen",name:"Kitchen stove",x:15,y:2};
export const atKitchen=s=>s.location==="house"&&Math.abs((s.position?.x??-100)-kitchen.x)+Math.abs((s.position?.y??-100)-kitchen.y)<=1;
export function canCook(s,id){const m=meals[id];return !!m&&atKitchen(s)&&skill(s,"Cooking").level>=m.level&&Object.entries(m.needs).every(([k,n])=>(s.inventory[k]??0)>=n);}
export function cook(s,id){if(!canCook(s,id))throw Error("Recipe, ingredients or kitchen unavailable.");const m=meals[id],inventory={...s.inventory};for(const [k,n] of Object.entries(m.needs)){inventory[k]-=n;if(!inventory[k])delete inventory[k];}inventory[id]=(inventory[id]??0)+1;return gainSkill(gainXP({...s,inventory,clock:advance(s.clock,15),cooked:{...s.cooked,[id]:(s.cooked?.[id]??0)+1}},10),"Cooking",20);}
