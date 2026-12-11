// Original pixel-art exterior renderer. Coordinates remain aligned to existing footprints.
export function drawBuilding(c,b){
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
