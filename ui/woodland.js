const art={};
if(typeof Image!=="undefined")for(const [folder,names] of Object.entries({trees:["cherry","oak_summer","oak_autumn","oak_winter","pine","pine_gold","pine_snow","white_blossom","willow","ancient_oak"],bushes:["green_shrub","white_flowers","pink_flowers","purple_flowers","yellow_flowers","cream_flowers","red_berries","rose_berries","snow_berries","lavender"]}))for(const name of names){const im=new Image();im.src=new URL("../assets/environment/"+folder+"/"+name+".png",import.meta.url).href;art[name]=im;}
function sprite(c,name,a,b,h){const im=art[name];if(!im?.complete||!im.naturalWidth)return false;const w=h*im.naturalWidth/im.naturalHeight;c.save();c.imageSmoothingEnabled=false;c.drawImage(im,a+8-w/2,b+15-h,w,h);c.restore();return true;}
// Original pixel vegetation, deterministic and purely decorative.
const palettes={Spring:["#294e35","#426e39","#608e43","#86ad55"],Summer:["#244a32","#365f35","#4f8239","#75a04a"],Autumn:["#69442e","#9a5830","#c48038","#e0ac52"],Winter:["#405c59","#648078","#9bb6aa","#e3ece5"]};
export function woodland(c,map,season,ox,oy,width,height,minRow=0,maxRow=Infinity){
 const p=palettes[season]??palettes.Spring;
 const r=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
 for(let y=Math.max(0,minRow);y<map.length&&y<=maxRow;y++)for(let x=0;x<map[y].length;x++){
 const a=x*16,b=y*16;if(a<ox-48||a>ox+width+48||b<oy-48||b>oy+height+64)continue;
 if(map[y][x]==="U"){
 const shrubs=["green_shrub","white_flowers","pink_flowers","purple_flowers","yellow_flowers","cream_flowers","red_berries","rose_berries","lavender"];
 if(sprite(c,season==="Winter"?"snow_berries":shrubs[(x*13+y*7)%shrubs.length],a,b,17))continue;
 r(a+1,b+12,15,3,"rgba(35,50,25,.22)");
 for(const [u,v,w,h] of [[1,5,9,9],[6,2,9,12],[10,7,6,7]]){r(a+u,b+v,w,h,p[0]);r(a+u+1,b+v+1,w-2,h-3,p[1]);r(a+u+2,b+v+2,w-4,3,p[2]);}
 if((x+y)%3===0&&season!=="Winter"){r(a+5,b+7,2,2,"#d6a6b8");r(a+11,b+9,2,2,"#e4c6a0");}
 continue;
 }
 if(map[y][x]!=="T")continue;
 const n=(x*17+y*31+x*y)%7;
 const oak=season==="Winter"?"oak_winter":season==="Autumn"?"oak_autumn":"oak_summer";
 const pine=season==="Winter"?"pine_snow":season==="Autumn"?"pine_gold":"pine";
 const name=n<3?pine:season==="Spring"&&n===3?"cherry":season==="Spring"&&n===4?"white_blossom":oak;
 if(sprite(c,name,a,b,n<3?48:44+n%3*3))continue;
 r(a-5,b+10,26,4,"rgba(35,50,25,.22)");
 r(a+6,b-9,5,24,"#65452f");r(a+7,b-8,2,22,"#a47b50");r(a+2,b+13,12,2,"#65452f");
 if(n<3){
 for(let i=0;i<4;i++){const z=b-37+i*9,ww=10+i*7,l=a+8-Math.floor(ww/2);r(l+3,z,ww-6,4,p[1]);r(l,z+4,ww,9,p[0]);r(l+2,z+3,ww-5,6,p[2]);r(l+4,z+3,Math.max(2,ww-12),2,p[3]);}
 }else{
 const lift=n%3*3;
 for(const [u,v,ww,hh] of [[-8,-22,32,19],[-4,-32,25,23],[3,-37,15,17],[-12,-17,17,14],[14,-20,15,14]]){r(a+u,b+v-lift,ww,hh,p[0]);r(a+u+2,b+v-lift+1,ww-4,hh-5,p[1]);r(a+u+3,b+v-lift+2,ww-7,Math.max(3,hh-10),p[2]);r(a+u+5,b+v-lift+3,Math.max(2,ww-13),2,p[3]);}
 }
 if(n%3===0){r(a-5,b+10,10,5,p[0]);r(a-3,b+7,7,5,p[2]);if(season!=="Winter"){r(a-3,b+8,2,2,"#d6b86b");r(a+1,b+10,2,2,"#e6c8a2")}}
 }
}
