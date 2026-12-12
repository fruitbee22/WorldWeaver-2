import {advance} from "./clock.js";
import {tier,toolMinutes} from "./blacksmith.js?v=053";
import {gainXP} from "./player.js";
import {gainSkill} from "./skills.js?v=035";
export const width=8,height=9;
export const blocks={soil:{label:"Dirt",minutes:3},stone:{label:"Stone",minutes:5,item:"stone"},copper:{label:"Copper",minutes:8,item:"copper_ore"},iron:{label:"Iron",minutes:12,item:"iron_ore"}};
export const inCave=s=>/^mine[123]$/.test(s.location);
export function beginDig(s,random=Math.random){if(!inCave(s))throw Error("Enter a cave first.");if(s.excavation?.location===s.location)return s;const floor=Number(s.location.slice(4));const cells=Array.from({length:width*height},(_,i)=>{const r=random();return i<width?"soil":r<.25?"soil":r<.72-floor*.04?"stone":r<.95-floor*.05?"copper":"iron";});return {...s,excavation:{location:s.location,cells,remaining:18+6*tier(s,"pickaxe"),limit:18+6*tier(s,"pickaxe")}};}
export function exposed(d,i){return i>=0&&i<d.cells.length&&d.cells[i]!==null&&(i<width||d.cells[i-width]===null||i%width>0&&d.cells[i-1]===null||i%width<width-1&&d.cells[i+1]===null||i+width<d.cells.length&&d.cells[i+width]===null);}
export function breakBlock(s,i){const d=s.excavation;if(!inCave(s)||d?.location!==s.location||!d.remaining||!Number.isInteger(i)||!exposed(d,i))throw Error("Choose an exposed block with remaining pickaxe uses.");const b=blocks[d.cells[i]],cells=d.cells.slice();cells[i]=null;const inventory={...s.inventory};if(b.item)inventory[b.item]=(inventory[b.item]??0)+1;return gainSkill(gainXP({...s,inventory,clock:advance(s.clock,Math.max(1,toolMinutes(s,"pickaxe",b.minutes))),excavation:{...d,cells,remaining:d.remaining-1}},2),"Mining",2);}
