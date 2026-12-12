import {drawDecor} from "./map-editor.js?v=090a";
import {parkDock,parkBridge} from "../content/town.js?v=089a";
// Existing park pond footprint retained. Decorative shore and boardwalk.
export function drawPond(c,map,park=true){
 const r=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
 for(let y=0;y<map.length;y++)for(let x=0;x<map[y].length;x++){
 if(map[y][x]!=="Q")continue;
 const a=x*16,b=y*16;
 r(a,b,16,16,"#287eaa");
 for(let i=0;i<6;i++){const u=(x*13+y*7+i*11)%13,v=(x*5+y*19+i*7)%16;r(a+u,b+v,3,1,i%2?"#439ec0":"#236e99")}
 for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1]])if(map[y+dy]?.[x+dx]!=="Q"){
 for(let k=0;k<16;k+=2){const d=2+(x+y+k)%3,u=dx<0?0:dx>0?16-d:k,v=dy<0?0:dy>0?16-d:k;r(a+u,b+v,dx?d:2,dy?d:2,"#8c815e");r(a+u+(dx<0?d:dx>0?-1:0),b+v+(dy<0?d:dy>0?-1:0),dx?1:2,dy?1:2,"#a6d7d5")}
 if((x+y)%3===0){const u=a+(dx<0?3:dx>0?12:8),v=b+(dy<0?3:dy>0?12:8);r(u,v-5,1,6,"#4f803e");r(u+2,v-7,1,8,"#789c46");r(u+2,v-8,2,3,"#8e653e")}
 }
 if((x*17+y*31)%9===0){r(a+5,b+6,6,4,"#548c47");r(a+6,b+5,4,6,"#548c47");r(a+8,b+5,2,2,"#287eaa");if((x+y)%2===0)r(a+6,b+6,2,2,"#e9b5cf")}
 }
 if(park&&lakeArt?.naturalWidth){c.save();c.beginPath();for(let y=3;y<=12;y++)for(let x=23;x<=35;x++)if(map[y]?.[x]==="Q")c.rect(x*16,y*16,16,16);c.clip();c.imageSmoothingEnabled=true;const w=lakeArt.naturalWidth,h=lakeArt.naturalHeight;c.drawImage(lakeArt,w*.34,h*.40,w*.22,h*.23,23*16,3*16,13*16,10*16);c.restore();}
 // Walkable existing path along the south bank, styled as a wooden boardwalk.
 if(park){const dock=new Set(parkDock.map(([x,y])=>x+","+y));for(const [x,y] of parkDock){const a=x*16,b=y*16;r(a,b,16,16,"#ad8051");for(let i=0;i<16;i+=4){r(a,b+i,16,1,"#705034");r(a,b+i+1,16,1,"#d1aa72");r(a+((x+y+i)%3)*5,b+i+2,1,1,"#785a3b");}for(const [dx,dy] of [[0,-1],[0,1],[-1,0],[1,0]])if(!dock.has((x+dx)+","+(y+dy))){const u=dx<0?0:dx>0?14:0,v=dy<0?0:dy>0?14:0;r(a+u,b+v,dx?2:16,dy?2:16,"#795336");if((x+y)%2===0){r(a+(dx>0?13:1),b+(dy>0?12:1),3,4,"#63452e");r(a+(dx>0?13:1),b+(dy>0?12:1),3,1,"#e0b57d");}}}}
 if(park)drawDecor(c,0);
}

export function drawFarmRiver(c,map){drawPond(c,map,false);for(let y=14;y<=16;y++){const center=55+Math.round(2*Math.sin(y/5));for(let x=center-1;x<=center+1;x++){const a=x*16,b=y*16;c.fillStyle="#9d7045";c.fillRect(a,b,16,16);for(let i=0;i<16;i+=4){c.fillStyle="#67482f";c.fillRect(a+i,b,1,16);c.fillStyle="#c39b64";c.fillRect(a+i+1,b,1,16)}if(y===14||y===16){c.fillStyle="#65482e";c.fillRect(a,b+(y===14?0:13),16,3)}}}}

const lakeArt=typeof Image==="undefined"?null:new Image();if(lakeArt){lakeArt.onload=()=>window.dispatchEvent(new Event("world-art-ready"));lakeArt.src=new URL("../assets/environment/pond_garden/pond_complete.png?v=083c",import.meta.url).href;}

const shoreArt={};for(const name of ["waterfall_01","rock_01","rock_02","rock_03","reeds_01","water_lily_01","water_lily_02"]){if(typeof Image==="undefined")break;const im=new Image();im.onload=()=>window.dispatchEvent(new Event("world-art-ready"));im.src=new URL("../assets/environment/pond_garden/"+name+".png?v=089b",import.meta.url).href;shoreArt[name]=im;}
function lakeShore(c){const draw=(name,x,y,w)=>{const im=shoreArt[name];if(!im?.naturalWidth)return;const h=w*im.naturalHeight/im.naturalWidth;c.drawImage(im,x*16-w/2,y*16-h,w,h);};c.save();c.imageSmoothingEnabled=true;for(const [x,y,w,n] of [[26,3.6,22,1],[27.3,3.7,24,2],[28.7,3.8,24,3],[30,3.7,27,1],[34.7,5.2,23,2],[35.4,6.3,22,3],[35.4,9.8,20,1],[33.8,12.1,22,2],[31.7,12.8,22,3],[26.8,12.7,22,2],[24.7,11.8,22,1],[23.5,10.5,20,3],[23.6,6.3,22,2],[24.7,4.6,20,1]])draw("rock_0"+n,x,y,w);draw("waterfall_01",32.6,5.1,72);draw("reeds_01",24.3,6.9,23);draw("reeds_01",34.7,10.7,22);draw("water_lily_01",31.2,8.1,24);draw("water_lily_02",26.2,10.5,20);c.restore();}
