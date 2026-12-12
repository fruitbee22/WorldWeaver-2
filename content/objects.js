import {kitchen} from "../engine/cooking.js?v=054";
import {inspectables} from "./inspect.js?v=041";
import {npcs} from "./npcs.js?v=085e";
import {buildings} from "./town.js?v=083c";
export const objects={farm:[{id:"enter",name:"Farmhouse door",x:6,y:7}],house:[{id:"exit",name:"Exit farmhouse",x:5,y:9},{id:"bed",name:"Bed",x:2,y:2},{id:"chest",name:"Chest",x:7,y:1}]};
for(const [id,bs] of Object.entries(buildings))objects[id]=bs.map(([x,y,w,h,name,id])=>({id,name,x:x+Math.floor(w/2),y:y+h-1}));
objects.village.push(...npcs);
objects.house.push({id:"workbench",name:"Workbench",x:9,y:2});

objects.village.push({id:"noticeboard",name:"Village noticeboard",x:18,y:15});

objects.farm.push({id:"barnDoor",name:"Barn door",x:13,y:22},{id:"coopDoor",name:"Chicken coop",x:20,y:22});objects.barn=[{id:"barnExit",name:"Exit barn",x:6,y:9}];objects.coop=[{id:"coopExit",name:"Exit coop",x:4,y:6}];

export const spicyObject={id:"spicy",name:"Spicy",x:4,y:4};

for(const [id,o] of Object.entries(inspectables))objects[o.location].push({...o,id,inspectable:true});



objects.farm.push({id:"compost",name:"Compost station",x:12,y:12});

objects.house.push({id:"bookshelf",name:"Bookshelf",x:4,y:1});

objects.house=objects.house.filter(o=>o.id!=="bed").map(o=>o.id==="exit"?{...o,x:9,y:15}:o.id==="chest"?{...o,x:16,y:9}:o.id==="workbench"?{...o,x:16,y:11}:o);objects.house.push({id:"stairsUp",name:"Upstairs",x:10,y:2});objects.upstairs=[{id:"stairsDown",name:"Downstairs",x:10,y:2},{id:"bed",name:"Venus's bed",x:2,y:3}];

objects.house.push(kitchen);

objects.storeInterior=[{id:"storeCounter",name:"Shop counter",x:7,y:3},{id:"storeExit",name:"Exit shop",x:7,y:9}];objects.smithInterior=[{id:"smithCounter",name:"Forge counter",x:7,y:3},{id:"smithExit",name:"Exit blacksmith",x:7,y:9}];
for(const [id,x] of [["shop",37],["bakery",25],["smith",8],["tailor",11]])objects.village.find(o=>o.id===id).x=x;

for(const id of ["bakery","tailor"])objects[id+"Interior"]=[{id:id+"Counter",name:id==="bakery"?"Bakery counter":"Tailor counter",x:7,y:3},{id:id+"Exit",name:"Exit "+id,x:7,y:9},...(id==="bakery"?[{id:"bakeryRequests",name:"Deliver bakery requests",x:10,y:3}]:[])];

objects.upstairs.push({id:"sewingTable",name:"Sewing table",x:5,y:3});

objects.coop.push({id:"flock",name:"Chicken care",x:2,y:2});

objects.house.push({id:"artisanStation",name:"Artisan station",x:15,y:12});
objects.farm.push({id:"shippingBin",name:"Shipping bin",x:8,y:8});
objects.village.push({id:"gardenBench1",name:"Pond garden bench",x:42,y:10},{id:"gardenBench2",name:"Pond garden bench",x:49,y:10});

objects.storeInterior=[{id:"storeCounter",name:"Shop counter",x:18,y:4},{id:"storeExit",name:"Exit shop",x:12,y:17},{id:"storeSeeds",name:"Seed rack",x:3,y:8},{id:"storeProduce",name:"Fresh produce",x:8,y:10},{id:"storeFood",name:"Groceries",x:17,y:11}];
