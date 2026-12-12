import {artefacts} from "./archaeology.js?v=071";
import {bouquets} from "./bouquets.js?v=070";
import {patterns} from "./yarn.js?v=069";
import {insects} from "./insects.js?v=068";
import {meals} from "./cooking.js?v=054";
import {crops} from "../content/crops.js?v=038";
export const goods={wood:{name:'Wood',sell:4},berries:{name:'Berries',sell:8},herbs:{name:'Herbs',sell:10},stone:{name:'Stone',sell:3},copper_ore:{name:'Copper ore',sell:12},iron_ore:{name:'Iron ore',sell:25},pond_carp:{name:"Pond carp",sell:18},perch:{name:"Perch",sell:30},golden_carp:{name:"Golden carp",sell:80},turnip_seed:{name:"Turnip seeds",buy:5},turnip:{name:"Turnip",sell:12}};
export function wallet(s){return s.gold===undefined?{...s,gold:50}:s}
export function trade(s,id,kind,n=1){s=wallet(s);if(!["village","storeInterior","bakeryInterior","tailorInterior"].includes(s.location))throw Error("Visit Hollowbrook to trade.");if(!Number.isSafeInteger(n)||n<1)throw Error("Invalid quantity");const price=(s.location==="bakeryInterior"?bakeryGoods:s.location==="tailorInterior"?tailorGoods:goods)[id]?.[kind];if(!price||!["buy","sell"].includes(kind))throw Error("Unavailable trade");const inventory={...s.inventory},count=inventory[id]??0,total=n*price;if(!Number.isSafeInteger(total))throw Error("Invalid total");if(kind==="buy"){if(s.gold<total)throw Error("Not enough gold");inventory[id]=count+n;return {...s,inventory,gold:s.gold-total}}if(count<n)throw Error("Not enough items");if(count===n)delete inventory[id];else inventory[id]=count-n;return {...s,inventory,gold:s.gold+total}}

for(const [id,c] of Object.entries(crops)){if(c.buy)goods[id+"_seed"]={name:c.name+" seeds",buy:c.buy};if(c.sell)goods[id]={name:c.name,sell:c.sell}}

goods.chicken_feed={name:"Chicken feed",buy:3};goods.egg={name:"Egg",sell:10};

for(const [id,m] of Object.entries(meals))goods[id]={name:m.name,sell:m.sell};

export const bakeryGoods={flour:{name:"Flour",buy:6},sugar:{name:"Sugar",buy:8},butter:{name:"Butter",buy:12},bread:{name:"Bread",buy:15}};export const tailorGoods={linen:{name:"Linen",buy:18},thread:{name:"Thread",buy:5},wool_cloth:{name:"Wool cloth",buy:25},linen_shirt:{name:"Linen shirt",buy:60},linen_pinafore:{name:"Linen pinafore",buy:85}};

Object.assign(goods,{mayonnaise:{name:"Mayonnaise",sell:30},berry_preserves:{name:"Berry preserves",sell:24},strawberry_preserves:{name:"Strawberry preserves",sell:60},pickled_turnip:{name:"Pickled turnip",sell:32},pickled_carrot:{name:"Pickled carrot",sell:40}});
goods.bug_net={name:"Bug net",buy:75};for(const [id,v] of Object.entries(insects))goods[id]={name:v.name,sell:v.sell};
Object.assign(tailorGoods,{yarn:{name:"Yarn",buy:8},crochet_hook:{name:"Crochet hook",buy:35},knitting_needles:{name:"Knitting needles",buy:35}});for(const [id,p] of Object.entries(patterns)){goods[id]={name:p.name,sell:p.sell};tailorGoods[id]={name:p.name,sell:p.sell}}
for(const [id,p] of Object.entries(bouquets))goods[id]={name:p.name,sell:p.sell};
goods.trowel={name:"Archaeology trowel",buy:60};for(const [id,p] of Object.entries(artefacts))goods[id]={name:p.name,sell:p.sell};
Object.assign(goods,{quartz:{name:"Quartz",sell:35},amethyst:{name:"Amethyst",sell:80},ruby:{name:"Ruby",sell:140}});
