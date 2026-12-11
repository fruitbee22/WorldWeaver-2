const pathArt={};
if(typeof Image!=="undefined")for(const kind of ["dirt","cobble","stone"])for(const row of ["top","middle","bottom"])for(const col of ["left","center","right"]){const name=kind+"_auto_"+row+"_"+col;const im=new Image();im.src=new URL("../assets/environment/paths/"+name+".png",import.meta.url).href;pathArt[name]=im;}
function drawPath(c,map,x,y,kind,season){
 const a=x*16,b=y*16,connected=(dx,dy)=>map[y+dy]?.[x+dx]==="P"||map[y+dy]?.[x+dx]==="B";
 const edges=[!connected(0,-1),!connected(1,0),!connected(0,1),!connected(-1,0)];
 const center=pathArt[kind+"_auto_middle_center"];
 if(!center?.complete||!center.naturalWidth)return false;
 c.save();c.imageSmoothingEnabled=false;if(kind==="stone"){c.save();c.translate(a+8,b+8);c.rotate((hash(x,y,211)%4)*Math.PI/2);c.drawImage(center,-8,-8,16,16);c.restore();}else c.drawImage(center,a,b,16,16);
 // Split into quadrants so opposite edges and narrow paths connect correctly.
 if(season==="Spring"||season==="Summer")for(let q=0;q<4;q++){
 const right=q%2===1,bottom=q>=2;
 const row=edges[bottom?2:0]?(bottom?"bottom":"top"):"middle";
 const col=edges[right?1:3]?(right?"right":"left"):"center";
 if(kind==="stone"&&row==="middle"&&col==="center")continue;
 const im=pathArt[kind+"_auto_"+row+"_"+col];
 if(im?.complete&&im.naturalWidth){const sx=right?im.naturalWidth/2:0,sy=bottom?im.naturalHeight/2:0;c.drawImage(im,sx,sy,im.naturalWidth/2,im.naturalHeight/2,a+(right?8:0),b+(bottom?8:0),8,8);}
 }
 c.restore();return true;
}
const grassNames=["plain","sparse_tufts","long_tufts","clover","sparse_pink_flowers","daisies","mixed_flowers","orange_flowers","pink_flowers","white_orange_flowers","rocks"];
const grassArt=typeof Image==="undefined"?[]:grassNames.map(name=>{const im=new Image();im.src=new URL("../assets/environment/grass/grass_"+name+".png",import.meta.url).href;return im;});
// Deterministic pixel terrain; visual only, never changes tile collision or saves.
const hash=(x,y,k=0)=>((Math.imul(x+101,374761393)^Math.imul(y+103,668265263)^Math.imul(k+17,1274126177))>>>0)%997;
const palettes={Spring:["#769b48","#83a950","#62873d","#a4bd64","#d8d99a"],Summer:["#608d40","#72a04a","#4f7936","#91ad56","#e2d98a"],Autumn:["#a48c4b","#b39b55","#90753d","#c5ad66","#e5bd79"],Winter:["#d5e0df","#e5ece8","#b9ceca","#c8d9d5","#f5f4e9"]};
export function terrain(c,map,x,y,t,season,images,pathKind="dirt"){
 const a=x*16,b=y*16,p=palettes[season]??palettes.Spring;
 const r=(u,v,w,h,color)=>{c.fillStyle=color;c.fillRect(a+u,b+v,w,h)};
 const path=t==="P",base=path?"#c4a16a":p[0];
 r(0,0,16,16,base);
 if(path&&drawPath(c,map,x,y,pathKind,season))return;
 if(!path&&(season==="Spring"||season==="Summer")){
 const roll=hash(x,y,123)%100;
 const index=t!=="G"?0:roll<72?0:roll<85?1:roll<91?2:roll<94?3:roll<97?4:5+hash(x,y,124)%6;
 const art=grassArt[index]?.naturalWidth?grassArt[index]:grassArt[0];
 if(art?.complete&&art.naturalWidth){c.save();c.imageSmoothingEnabled=false;c.drawImage(art,a,b,16,16);c.restore();return;}
 }
 const im=images?.grass;
 if(!path&&season==="Spring"&&im?.complete&&im.naturalWidth){c.save();c.globalAlpha=.32;c.drawImage(im,a,b,16,16);c.restore()}
 for(let i=0;i<9;i++){const u=hash(x,y,i*3)%16,v=hash(x,y,i*3+1)%16;r(u,v,1+(i%3===0&&u<15?1:0),1,path?(i%2?"#d3b580":"#b38e59"):p[1+i%3]);}
 if(path){
 for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1]]){const n=map[y+dy]?.[x+dx];if(!n||n==="P")continue;for(let k=0;k<16;k+=2){const d=1+hash(x,y,k+dx*17+dy*31)%4;const u=dx<0?0:dx>0?16-d:k,v=dy<0?0:dy>0?16-d:k;r(u,v,dx?d:2,dy?d:2,p[0]);}}
 if(hash(x,y,77)%4===0){r(5,9,3,2,"#a88b60");r(5,8,3,1,"#e0c48e")}
 }else if(t==="G"){
 for(let i=0;i<3;i++){const u=2+hash(x,y,40+i)%12,v=3+hash(x,y,50+i)%11;r(u,v,1,2,p[2]);r(u+1,v-1,1,2,p[3]);}
 if(hash(x,y,90)%11===0&&season!=="Winter"){r(7,9,1,3,p[2]);r(6,7,3,2,hash(x,y,91)%2?"#f1d58a":"#e6b6cf");r(7,7,1,1,"#fff0bc")}
 }
}
