const plazaArt={};
if(typeof Image!=="undefined")for(const name of ["general_store","bakery","blacksmith","tailor","noticeboard","flower_planter","bench_front","street_lamp"]){const im=new Image();im.src=new URL("../assets/buildings/market_plaza/"+name+".png",import.meta.url).href;plazaArt[name]=im;}
export function drawPlazaAsset(c,name,x,base,w){const im=plazaArt[name];if(!im?.complete||!im.naturalWidth)return false;const h=w*im.naturalHeight/im.naturalWidth;c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";
 // Restore opaque interior regions lost during sprite extraction.
 c.fillStyle="#30251f";
 if(name==="blacksmith")c.fillRect(x+w*.40,base-h+h*.39,w*.43,h*.065);
 if(name==="bakery"){c.beginPath();c.moveTo(x+w*.81,base-h*.16);c.lineTo(x+w*.94,base-h*.15);c.lineTo(x+w*.92,base-h*.035);c.lineTo(x+w*.80,base-h*.045);c.closePath();c.fill();}
 c.drawImage(im,x,base-h,w,h);c.restore();return true;}
const farmArt={};
if(typeof Image!=="undefined")for(const name of ["farmhouse","barn","chicken_coop","well","shipping_bin"]){const im=new Image();im.src=new URL("../assets/buildings/farm/"+name+".png",import.meta.url).href;farmArt[name]=im;}
export function drawFarmAsset(c,name,x,base,w){const im=farmArt[name];if(!im?.complete||!im.naturalWidth)return false;const h=w*im.naturalHeight/im.naturalWidth;c.save();c.imageSmoothingEnabled=false;if(name==="farmhouse"){c.beginPath();c.rect(x,base-h,w,h);c.rect(x,base-h,w*100/418,h*130/282);c.clip("evenodd");}c.drawImage(im,x,base-h,w,h);c.restore();return true;}
// Original pixel-art exterior renderer. Coordinates remain aligned to existing footprints.
function coreBuilding(c,b){
 const [x,y,w,h,name,id]=b,W=w*16,H=h*16,base=(y+h)*16;
 const farm=id==="barn"||id==="coop",smith=id==="smith",shop=["shop","bakery","tailor"].includes(id),n=Number(id.slice(-1))||0;
 const roof=({shop:"#405b55",bakery:"#99583f",tailor:"#645773",smith:"#414d58",barn:"#854b40",coop:"#667b4c"})[id]??["#566b79","#815447","#62754e"][n%3];
 const wall=smith?"#92918a":farm?"#b38b60":"#ddc9a7",wood="#503c32",rh=Math.round(H*.48),e=-H+rh;
 c.save();c.translate(x*16,base);
 const R=(x,y,w,h,col)=>{if(w<=0||h<=0)return;c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 R(-3,-3,W+6,6,"rgba(35,30,25,.25)");R(0,e,W,-e,wood);R(3,e,W-6,-e-7,wall);
 for(let yy=e+3;yy<-8;yy+=6)for(let xx=4;xx<W-7;xx+=12){if(smith)R(xx+(yy%12?2:0),yy,8,4,["#aaa69a","#797b76","#98968b"][Math.abs(xx+yy)%3]);else if(farm)R(xx,yy,1,5,"#96714d");else R(xx,yy,3,1,"#c5ae8e")}
 R(0,-8,W,8,"#69655c");for(let xx=2;xx<W-5;xx+=9){R(xx,-7,7,3,"#969085");R(xx+3,-3,6,2,"#827c70")}
 for(let xx=2;xx<W;xx+=Math.max(20,Math.floor(W/4)))R(xx,e,4,-e-8,wood);
 for(let yy=-H;yy<e;yy+=4){let inset=Math.max(0,Math.round((e-yy)*.55));let left=inset-3,right=W-inset+3;R(left,yy,right-left,4,roof);for(let xx=left+1+(yy%8?3:0);xx<right-2;xx+=7){R(xx,yy,Math.min(5,right-xx),1,"rgba(255,255,255,.20)");R(xx,yy+3,Math.min(6,right-xx),1,"rgba(0,0,0,.30)");R(xx,yy+1,1,2,"rgba(0,0,0,.17)")}}
 R(-4,e-2,W+8,5,wood);R(-3,e-2,W+6,1,"#a38460");
 if(smith||id==="bakery"){R(W-22,-H-8,12,25,"#77736a");for(let yy=-H-6;yy<-H+16;yy+=5)R(W-21,yy,10,1,"#4e4b46");R(W-24,-H-9,16,4,"#514a43")}
 const dw=farm?24:18,dx=Math.floor((W-dw)/2),dh=Math.min(28,-e-8);
 R(dx-2,-dh-2,dw+4,dh+2,wood);R(dx,-dh,dw,dh,"#906b48");for(let xx=dx+3;xx<dx+dw;xx+=5)R(xx,-dh+2,1,dh-3,"#6c4b35");R(dx+dw-5,-12,2,2,"#e4bd72");R(dx-3,-2,dw+6,2,"#b7ab96");
 for(const xx of [8,W-26]){if(xx+18>dx-2&&xx<dx+dw+2)continue;let yy=e+7;R(xx,yy,18,16,wood);R(xx+2,yy+2,14,12,smith?"#d6a46a":"#7d9ea4");R(xx+3,yy+3,5,4,"#b6cbd0");R(xx+8,yy+2,2,12,wood);R(xx+2,yy+7,14,2,wood);R(xx-1,yy+15,20,3,"#a48b68");if(!farm&&!smith){R(xx,yy+18,18,4,"#896044");for(let i=0;i<5;i++){R(xx+1+i*3,yy+16,3,3,"#557b40");R(xx+1+i*3,yy+15,2,2,i%2?"#e5a2a8":"#e5d58a")}}}
 if(shop){R(dx-8,e+1,dw+16,9,wood);R(dx-6,e+2,dw+12,6,"#c6a16b");for(let i=0;i<5;i++)R(dx-3+i*5,e+4,3,2,wood)}
 if(id==="barn"){R(W/2-8,-H+12,16,12,wood);R(W/2-6,-H+14,12,8,"#b28c58")}
 if(name){c.fillStyle="#fff1d7";c.font="8px sans-serif";R(0,0,W,10,"#59412b");c.fillStyle="#fff1d7";c.fillText(name,4,8)}
 c.restore();
}

// Distinct architectural silhouettes, anchored to the original front edge.
export function drawBuilding(c,b){
 const [x,y,w,h,name,id]=b, W=w*16, H=h*16, base=(y+h)*16;
 const R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 if((id==="barn"||id==="coop")&&drawFarmAsset(c,id==="coop"?"chicken_coop":id,x*16,base,id==="coop"?W+8:W))return;
 const plazaName=({shop:"general_store",bakery:"bakery",smith:"blacksmith",tailor:"tailor"})[id];
 if(plazaName&&drawPlazaAsset(c,plazaName,x*16,base,W))return;
 const variant=id.startsWith("home")?Number(id.slice(-1)):0;
 const height=({bakery:4,smith:3.5,tailor:6.5,shop:5.5,barn:6,coop:3})[id]??[5,4,6,4.5,5.5,3.5][(variant+5)%6];
 coreBuilding(c,[x,y+h-height,w,height,name,id]);
 c.save();c.translate(x*16,base);
 if(id==="smith"){
 R(2,-42,30,40,"#514a42");R(5,-38,24,34,"#333536");R(8,-17,18,13,"#77716a");R(11,-17,12,4,"#ef9b42");R(14,-20,6,5,"#ffd47a");R(0,-45,35,6,"#424b50");R(3,-39,3,39,"#78604a");R(29,-39,3,39,"#78604a");
 R(W-28,-90,18,42,"#6f706c");for(let j=-88;j<-48;j+=6)R(W-27,j,16,1,"#484b49");R(W-31,-94,24,5,"#454746");
 }else if(id==="bakery"||id==="shop"){
 const aw=id==="bakery"?W-12:Math.floor(W*.46),left=6;
 R(left-3,-27,aw+6,5,"#674b35");for(let i=0;i<aw;i+=6)R(left+i,-22,Math.min(6,aw-i),9,i%12?"#e8d2a1":id==="bakery"?"#a94f40":"#597b56");
 for(let i=0;i<aw;i+=12)R(left+i,-13,6,3,"#c4aa82");
 for(const xx of [left,left+aw-3])R(xx,-10,3,10,"#6e4d34");
 R(left+4,-7,Math.min(30,aw-8),7,"#825b38");for(let i=0;i<3;i++)R(left+6+i*8,-10,6,4,id==="bakery"?"#d5a05b":"#8ca257");
 }else if(id==="tailor"){
 R(W/2-24,-100,48,22,"#594457");R(W/2-20,-96,40,14,"#d9c4b2");for(let i=0;i<3;i++){R(W/2-17+i*13,-94,9,10,"#73949d");R(W/2-13+i*13,-94,1,10,"#503c32")}
 for(let i=0;i<3;i++){R(8+i*8,-22,6,19,["#b65e78","#5d9395","#c9a356"][i]);R(8+i*8,-7,6,2,"#e5cfaa")}
 }else if(id==="barn"){
 const top=-height*16;for(let j=0;j<24;j+=4){const inset=Math.max(0,24-j);R(inset,top-12+j,W-2*inset,4,"#75443b");R(inset,top-12+j,W-2*inset,1,"#a56a55")}
 R(W/2-18,-33,36,33,"#5e4030");R(W/2-15,-30,30,30,"#a77951");R(W/2-1,-30,2,30,"#5e4030");for(let j=0;j<4;j++)R(W/2-14+j*8,-29,2,28,"#795237");
 }else if(id==="coop"){
 R(5,-5,5,8,"#65482e");R(W-10,-5,5,8,"#65482e");R(W/2-7,-12,14,12,"#49372a");for(let j=0;j<4;j++)R(W/2-8,-8+j*3,16,2,"#b68d5b");
 }else if(variant){
 if(variant%2){R(4,-30,24,30,"#bda485");R(2,-34,28,6,"#66534a");R(9,-23,13,15,"#77949a");R(14,-23,2,15,"#5e4939")}
 else{R(W-30,-25,26,25,"#bba27d");R(W-33,-30,32,7,"#52615c");R(W-24,-19,14,12,"#78979d")}
 }
 c.restore();
}
