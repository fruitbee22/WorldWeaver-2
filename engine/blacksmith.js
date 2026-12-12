import {advance} from "./clock.js";
export const tools={hoe:"Hoe",water:"Watering can",axe:"Axe",pickaxe:"Pickaxe"};
export const tiers=["Basic","Copper","Iron"];
export const tier=(s,id)=>Math.max(0,Math.min(2,Number(s.toolUpgrades?.[id])||0));
export function offer(s,id){if(!Object.hasOwn(tools,id))throw Error("Unknown tool");const n=tier(s,id);return n===2?null:{level:n+1,ore:n===0?"copper_ore":"iron_ore",amount:n===0?5:8,gold:n===0?100:250};}
export function canUpgrade(s,id){const o=offer(s,id);return !!o&&["village","smithInterior"].includes(s.location)&&s.gold>=o.gold&&(s.inventory[o.ore]??0)>=o.amount;}
export function upgrade(s,id){if(!canUpgrade(s,id))throw Error("Upgrade unavailable");const o=offer(s,id),inventory={...s.inventory};inventory[o.ore]-=o.amount;if(!inventory[o.ore])delete inventory[o.ore];return {...s,inventory,gold:s.gold-o.gold,toolUpgrades:{...s.toolUpgrades,[id]:o.level},clock:advance(s.clock,30)};}
export const toolMinutes=(s,id,base)=>Math.max(1,base-tier(s,id)*(base===10?3:1));

export const mineralGoods={"stone":{"name":"Stone","sell":3},"copper_ore":{"name":"Copper ore","sell":12},"iron_ore":{"name":"Iron ore","sell":25},"quartz":{"name":"Quartz","sell":35},"amethyst":{"name":"Amethyst","sell":80},"ruby":{"name":"Ruby","sell":140}};
export function sellMineral(s,id,n){const price=mineralGoods[id]?.sell;if(!["village","smithInterior"].includes(s.location)||!price||!Number.isSafeInteger(n)||n<1||(s.inventory[id]??0)<n)throw Error("Mineral sale unavailable");const inventory={...s.inventory};inventory[id]-=n;if(!inventory[id])delete inventory[id];return {...s,inventory,gold:(s.gold??50)+price*n};}
