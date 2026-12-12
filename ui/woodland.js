function randomAt(x,y,salt=0){let n=Math.imul(x+101,0x9e3779b1)^Math.imul(y+103,0x85ebca6b)^Math.imul(salt+17,0xc2b2ae35);n=Math.imul(n^(n>>>16),0x7feb352d);n=Math.imul(n^(n>>>15),0x846ca68b);return ((n^(n>>>16))>>>0)/4294967296;}
const seasonalTrees={Spring:["pine","oak_summer","cherry","white_blossom","willow","ancient_oak"],Summer:["pine","oak_summer","willow","ancient_oak"],Autumn:["pine_gold","oak_autumn","oak_autumn"],Winter:["pine_snow","oak_winter"]};
const art={};
if(typeof Image!=="undefined")for(const [folder,names] of Object.entries({trees:["cherry","oak_summer","oak_autumn","oak_winter","pine","pine_gold","pine_snow","white_blossom","willow","ancient_oak"],bushes:["green_shrub","white_flowers","pink_flowers","purple_flowers","yellow_flowers","cream_flowers","red_berries","rose_berries","snow_berries","lavender"]}))for(const name of names){const im=new Image();im.src=new URL("../assets/environment/"+folder+"/"+name+".png",import.meta.url).href;art[name]=im;}
function sprite(c,name,a,b,h){const im=art[name];if(!im?.complete||!im.naturalWidth)return false;const w=h*im.naturalWidth/im.naturalHeight;c.save();c.imageSmoothingEnabled=false;c.drawImage(im,a+8-w/2,b+15-h,w,h);c.restore();return true;}
// Original pixel vegetation, deterministic and purely decorative.
const palettes={Spring:["#294e35","#426e39","#608e43","#86ad55"],Summer:["#244a32","#365f35","#4f8239","#75a04a"],Autumn:["#69442e","#9a5830","#c48038","#e0ac52"],Winter:["#405c59","#648078","#9bb6aa","#e3ece5"]};
export function woodland(c,map,season,ox,oy,width,height,minRow=0,maxRow=Infinity,extra=false,parkDecor=false){
 const p=palettes[season]??palettes.Spring;
 const r=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
 for(let y=Math.max(0,minRow);y<map.length&&y<=maxRow;y++)for(let x=0;x<map[y].length;x++){
 if(extra&&y<=3&&x>=22&&x<=38)continue;
 const a=x*16,b=y*16;if(a<ox-48||a>ox+width+48||b<oy-48||b>oy+height+64)continue;
 if(map[y][x]==="U"){
 const shrubs=["green_shrub","white_flowers","pink_flowers","purple_flowers","yellow_flowers","cream_flowers","red_berries","rose_berries","lavender"];
 if(sprite(c,season==="Winter"?"snow_berries":shrubs[Math.floor(randomAt(x,y,8)*shrubs.length)],a+Math.round(randomAt(x,y,9)*6-3),b,14+Math.round(randomAt(x,y,10)*7)))continue;
 r(a+1,b+12,15,3,"rgba(35,50,25,.22)");
 for(const [u,v,w,h] of [[1,5,9,9],[6,2,9,12],[10,7,6,7]]){r(a+u,b+v,w,h,p[0]);r(a+u+1,b+v+1,w-2,h-3,p[1]);r(a+u+2,b+v+2,w-4,3,p[2]);}
 if((x+y)%3===0&&season!=="Winter"){r(a+5,b+7,2,2,"#d6a6b8");r(a+11,b+9,2,2,"#e4c6a0");}
 continue;
 }
 if(map[y][x]!=="T")continue;
 const n=Math.floor(randomAt(x,y,1)*7);
 const choices=seasonalTrees[season]??seasonalTrees.Spring;
 const name=choices[Math.floor(randomAt(x,y,2)*choices.length)];
 const dx=Math.round(randomAt(x,y,3)*10-5),dy=Math.round(randomAt(x,y,4)*4-2);
 const h=38+Math.round(randomAt(x,y,5)*17);
 if(sprite(c,name,a+dx,b+dy,h)){if(parkDecor)decorate(c,x,y,a+dx,b+dy,h,name);continue;}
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

// Hand-placed village foliage: fractional anchors, independent of collision grid.
const plazaFoliage=[];
function hedge(x1,y1,x2,y2){const n=Math.ceil(Math.hypot(x2-x1,y2-y1)/.48);for(let i=0;i<=n;i++){const t=i/Math.max(1,n),x=x1+(x2-x1)*t,y=y1+(y2-y1)*t;plazaFoliage.push({x,y:y+Math.sin(i*2.4)*.14,kind:"bush",i:plazaFoliage.length});}}
for(const [a,b] of [[22,38],[41,50]])for(let x=a;x<=b;x+=.85)plazaFoliage.push({x,y:1.5+Math.sin(x*2)*.45,kind:"tree",i:plazaFoliage.length});
for(let x=22.5;x<=38;x+=1.35)plazaFoliage.push({x,y:3.1+Math.sin(x*1.7)*.3,kind:"tree",i:plazaFoliage.length});
hedge(22,2.6,38,2.6);hedge(41,1.7,50,1.7);hedge(21.6,5,21.6,9);hedge(22,10.6,23,10.6);hedge(27,10.7,31,10.7);hedge(39.6,4.5,39.6,8);hedge(50.8,8.4,51.4,9.2);
plazaFoliage.sort((a,b)=>a.y-b.y);
export function plazaGreenery(c,season,playerY,front){const trees=seasonalTrees[season]??seasonalTrees.Spring;for(const o of plazaFoliage){if((o.y>playerY)!==front)continue;const k=randomAt(o.i,7,91),j=randomAt(o.i,8,92);const name=o.kind==="tree"?trees[Math.floor(k*trees.length)]:season==="Winter"?"snow_berries":k<.58?"green_shrub":k<.76?"white_flowers":k<.92?"pink_flowers":"cream_flowers";sprite(c,name,o.x*16,o.y*16,o.kind==="tree"?42+j*17:15+j*8);}}

export function plazaShadows(c,map,buildings){function shade(x,y,rx,ry,alpha){c.save();c.translate(x,y);c.scale(rx,ry);const g=c.createRadialGradient(0,0,.15,0,0,1);g.addColorStop(0,"rgba(27,39,23,"+alpha+")");g.addColorStop(1,"rgba(27,39,23,0)");c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();}for(let y=0;y<map.length;y++)for(let x=0;x<map[y].length;x++){if(map[y][x]==="T")shade(x*16+11,y*16+16,21,10,.24);if(map[y][x]==="U")shade(x*16+9,y*16+15,12,6,.18);}for(const o of plazaFoliage)shade(o.x*16+10,o.y*16+16,o.kind==="tree"?19:11,o.kind==="tree"?9:5,o.kind==="tree"?.18:.12);for(const [x,y,w,h] of buildings)shade((x+w/2)*16,(y+h)*16,w*8+8,13,.24);}

const decorations={};if(typeof Image!=="undefined")for(const [name,rev] of [["botanical_banners.png","8d3846dc"],["cream_fabric_garland.png","5fbc0806"],["dreamcatcher.png","98469851"],["fairy_lights.png","fa0b1ed0"],["green_bunting.png","9525e46b"],["lantern_garland.png","c22f8334"],["pink_bunting.png","7d53a084"],["purple_fabric_garland.png","bdd35735"],["ribbon_charms.png","d9076103"],["star_lantern_garland.png","7d7a1e89"],["sun_moon_banners.png","0c09839a"],["wisteria_garland.png","817fe376"]]){const im=new Image();im.src=new URL("../assets/environment/tree_decorations/"+name+"?v="+rev,import.meta.url).href;decorations[name]=im;}
function decorate(c,x,y,a,b,h,name){const choices=["pink_bunting.png","lantern_garland.png","wisteria_garland.png"];const index=[24,29,34].indexOf(x);if(y!==18||index<0)return;const im=decorations[choices[index]],tree=art[name];if(!im?.naturalWidth||!tree?.naturalWidth)return;const w=h*tree.naturalWidth/tree.naturalHeight*.76,dh=w*im.naturalHeight/im.naturalWidth;c.drawImage(im,a+8-w/2,b+15-h*.65,w,dh);}
