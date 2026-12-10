import {testNPC} from "./npcs.js?v=021";
import {buildings} from "./town.js?v=032";
export const objects={farm:[{id:"enter",name:"Farmhouse door",x:6,y:7}],house:[{id:"exit",name:"Exit farmhouse",x:5,y:9},{id:"bed",name:"Bed",x:2,y:2},{id:"chest",name:"Chest",x:7,y:1}]};
for(const [id,bs] of Object.entries(buildings))objects[id]=bs.map(([x,y,w,h,name,id])=>({id,name,x:x+Math.floor(w/2),y:y+h-1}));
objects.village.push(testNPC);
objects.house.push({id:"workbench",name:"Workbench",x:9,y:2});

objects.village.push({id:"noticeboard",name:"Village noticeboard",x:18,y:15});
