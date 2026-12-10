import {crops,cropOf} from "../content/crops.js?v=038";
import {gainSkill} from "./skills.js?v=035";
import {advance} from "./clock.js";import {mapFor} from "../content/maps.js?v=039b";import {position} from "./movement.js?v=039b";import {gainXP} from "./player.js";
export function starter(s){return s.flags.farmStarter?s:{...s,flags:{...s.flags,farmStarter:true},inventory:{...s.inventory,turnip_seed:(s.inventory.turnip_seed??0)+10},plots:s.plots??{}}}
export function farmAction(s,x,y,action){const p=position(s);if(s.location!=="farm"||mapFor(s)[y]?.[x]!=="G"||Math.abs(p.x-x)+Math.abs(p.y-y)>1)throw Error("Stand beside a grass tile.");const key=x+","+y,old=s.plots?.[key],plots={...s.plots},inventory={...s.inventory};let cost=5;
if(action==="hoe"){if(old)throw Error("Already tilled.");plots[key]={growth:0,seed:false,watered:-1};}
else if(action==="plant"||action.startsWith("plant:")){const crop=action.split(":")[1]??"turnip",seed=crop+"_seed";if(!crops[crop])throw Error("Unknown crop");if(!old||old.seed)throw Error("Choose empty tilled soil.");if(!inventory[seed])throw Error("No seeds left.");if(--inventory[seed]===0)delete inventory[seed];plots[key]={...old,seed:true,crop};}
else if(action==="water"){if(!old?.seed||old.growth>=cropOf(old).days||old.watered===s.clock.day)throw Error("Choose an unwatered growing crop.");plots[key]={...old,watered:s.clock.day};}
else if(action==="harvest"){if(!old?.seed||old.growth<cropOf(old).days)throw Error("Not ready yet.");plots[key]={growth:0,seed:false,watered:-1};const crop=old.crop??"turnip";inventory[crop]=(inventory[crop]??0)+1;s=gainXP(s,10);}
else throw Error("Unknown action");return gainSkill({...s,plots,inventory,clock:advance(s.clock,cost)},"Farming",action==="harvest"?10:5)}
export function grow(s){return {...s,plots:Object.fromEntries(Object.entries(s.plots??{}).map(([k,v])=>[k,{...v,growth:v.seed&&v.watered===s.clock.day?Math.min(cropOf(v).days,v.growth+1):v.growth}]))}}
