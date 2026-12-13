import {customMap} from "./map-custom.js?v=095b";
import {storeMap} from "./store.js?v=084";
import {townMaps} from "./town.js?v=089a";
export const farm=["TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT","TGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGT","TGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGT","TGGHHHHHHHHGGGGGGGGGGGGGGGGGGGGT","TGGHHHHHHHHGGGGGGGGGGGGGGGGGGGGT","TGGHHHHHHHHGGGGGGGGGGGGGGGGGGGGT","TGGHHHHHHHHGGGGGGGGGGGGGGGGGGGGT","TGGHHHHHHHHGGGGGGGGGGGGGGGGGGGGT","TGGGPPPPPPGGGGGGGGGGGGGGGGGGGGGT","TGGGPPPPPPGGGGGGGGGGGGGGGGGGGGGT","TGGGPPPPPPGGGGGGGGGGGGGGGGGGGGGT","TGGGGPPPGGGGGGGGGGGGGGGGGGGGGGGT","TGGGGPPPGGGGGGGGGGGGGGGGGGGGGGGT","TGGGGPPPGGGGGGGGGGGGGGGGGGGGGGGT","TGGGGPPPPPPPPPPPPPPPPPPPPPPGGGGT","TGGGGPPPPPPPPPPPPPPPPPPPPPPGGGGT","TGGGGPPPPPPPPPPPPPPPPPPPPPPGGGGT","TGGGGGGGGGGGGGGGGGGGGGGGPPPGGGGT","TGGGGGGGGGGGGGGGGGGGGGGGPPPGGGGT","TGGGGGGGGGGGGGGGGGGGGGGGPPPGGGGT","TGGGGGGGGGGGGGGGGGGGGGGGPPPGGGGT","TGGGGGGGGGGGGGGGGGGGGGGGPPPGGGGT","TGGGGGGGGGGGGGGGGGGGGGGGPPPGGGGT","TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT"];
export const house=["WWWWWWWWWWWWWWWWWWWW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGGGGGGGGGGGGGW","WGGGGGGWGGGGWGGGGGGW","WWWGWWWWWGWWWWWGWWWW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGGGGGGGGGGGGGW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGGGGGGGGGGGGGW","WGGGGGGGGGGGGGGGGGGW","WGGGGGGGGGGGGGGGGGGW","WWWWWWWWWDWWWWWWWWWW"];export const upstairs=["WWWWWWWWWWWWWWWWWWWW","WGGGGGGWGGGGWGGGGGGW","WGBGGGGWGGGGWGGBGGGW","WGBGGGGWGGGGWGGBGGGW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGGGGGGGGGGGGGW","WGGGGGGWGGGGWGGGGGGW","WWWGWWWWWGWWWWWGWWWW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGGGGGGGGGGGGGW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGGGGGGGGGGGGGW","WGGGGGGGGGGGGGGGGGGW","WGGGGGGGGGGGGGGGGGGW","WWWWWWWWWWWWWWWWWWWW"];export const village=["TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT","TGGGGGGGGGGGGGGGGGGGGGGGGGGGGT","TGGGGGGGGGGGGGGGGGGGGGGGGGGGGT","TGGGHHHHHHHHGGGGGGGHHHHHHHGGGT","TGGGHHHHHHHHGGGGGGGHHHHHHHGGGT","TGGGHHHHHHHHGGGGGGGHHHHHHHGGGT","TGGGHHHHHHHHGGGGGGGHHHHHHHGGGT","TGGGHHHHHHHHGGGGGGGHHHHHHHGGGT","TGGGGGPPPPGGGGGGGGGGGPPPGGGGGT","TGGGGGPPPPGGPPPPPPPGGPPPGGGGGT","TGGGGGPPPPPPPPPPPPPPPPPPGGGGGT","TGGGGGPPPPPPPPPPPPPPPPPPGGGGGT","TGGGGGPPPPPPPPPPPPPPPPPPGGGGGT","TGGGGGPPPPPPPPPPPPPPPPPPGGGGGT","TGGGGGPPPPGGPPPPPPPGGGGGGGGGGT","TGGGGGPPPPGGPPPPPPPGGGGGGGGGGT","TGGGGGPPPPGGPPPPPPPGGGGGGGGGGT","TGGGGGPPPPGGGGGGGGGGGGGGGGGGGT","TGGGGGPPPPGGGGGGGGGGGGGGGGGGGT","TGGGGGPPPPGGGGGGGGGGGGGGGGGGGT","TGGGGGGGGGGGGGGGGGGGGGGGGGGGGT","TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT"];const originalFarm=farm.slice();farm.splice(0,farm.length,...Array.from({length:40},(_,y)=>Array.from({length:48},(_,x)=>{if(x===0||y===0||x===47||y===39)return "T";const old=originalFarm[y]?.[x];if(old&&old!=="T")return old;if((y>=15&&y<=16&&x>=26&&x<=38)||(x>=24&&x<=26&&y>=23&&y<=34)||(y>=33&&y<=34&&x>=10&&x<=38))return "P";return "G"}).join("")));for(const [x,y,w,h] of [[7,17,12,6],[19,18,5,5]])for(let j=y;j<y+h;j++)farm[j]=farm[j].slice(0,x)+"W".repeat(w)+farm[j].slice(x+w);// Eastern meadow expansion: all original cultivable tiles remain unchanged.
const riverX=y=>55+Math.round(2*Math.sin(y/5));
for(let y=0;y<farm.length;y++){
 const row=farm[y].split("");if(y>=14&&y<=16)row[47]="P";
 for(let x=48;x<72;x++){
 const river=Math.abs(x-riverX(y))<=1;
 const bridge=y>=14&&y<=16;
 let t=y===0||y===39||x===71?"T":river?(bridge?"P":"Q"):bridge?"P":((x>=67&&y<10)||(x>=65&&y>30)||(x<=51&&y>29))&&(x*7+y*3)%5<3?"T":"G";
 if(y>16&&y<30&&x===64)t="P";
 row.push(t);
 }farm[y]=row.join("");
}
export const barn=Array.from({length:10},(_,y)=>y===0||y===9?"WWWWWWWWWWWWWW":"WGGGGGGGGGGGGW");export const coop=Array.from({length:7},(_,y)=>y===0||y===6?"WWWWWWWWW":"WGGGGGGGW");// Woodland outlines traced approximately from player annotated overview.
for(let y=2;y<=7;y++)for(let x=1;x<=10;x++)if(farm[y][x]==="G")farm[y]=farm[y].slice(0,x)+"H"+farm[y].slice(x+1);
const baseFarm=farm.slice();
const groves=[[[40,1],[52,1],[55,4],[54,8],[54,12],[51,13],[48,12],[46,14],[43,12],[42,9],[41,7]],[[62,1],[70,1],[70,10],[67,9],[65,7],[65,5],[63,4]],[[46,17],[50,18],[51,21],[49,24],[44,24],[41,23],[42,21]],[[48,25],[51,27],[52,32],[54,36],[54,38],[40,38],[41,35],[44,31],[46,29]],[[60,38],[61,34],[63,31],[66,30],[70,30],[70,38]]];
const shrubs=[[55,5,1,2],[59,11,1,2],[55,21,1,2],[51,24,1,1],[59,33,1,3],[68,27,2,2]];
function inside(x,y,p){let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;}return hit;}
const connectedFarm=farm.map((row,y)=>Array.from(row,(t,x)=>{
 if(y===0||y===39||x===0||x===71)return t;
 if(y>=14&&y<=16&&x>=25&&x<=47)return "P";
 if(x===64&&y>=17&&y<=38)return "P";
 if(t==="Q"||t==="P"||t==="W"||t==="H")return t;
 if(x>=40){if(groves.some(p=>inside(x+.5,y+.5,p)))return "T";
 if(shrubs.some(([a,b,w,h])=>((x-a)/w)**2+((y-b)/h)**2<=1))return "U";
 if(t==="T")return "G";}
 return t;
}).join(""));
function farmFor(s){return connectedFarm.map((row,y)=>Array.from(row,(t,x)=>{
 const k=x+","+y;
 if((s.plots?.[k]||s.sprinklers?.[k])&&(["H","W"].includes(t)||(["T","U","P"].includes(t)&&baseFarm[y][x]==="G")))return "G";
 return t;
}).join(""));}
const baseMapFor=s=>s.location==='storeInterior'?storeMap:['storeInterior',"bakeryInterior","tailorInterior",'smithInterior'].includes(s.location)?shopRoom:s.location==="barn"?barn:s.location==="coop"?coop:s.location==="house"?house:s.location==="upstairs"?upstairs:townMaps[s.location]??farmFor(s);export const graphical=s=>["storeInterior","bakeryInterior","tailorInterior","smithInterior","farm","house","upstairs","barn","coop","village","residential","park","mine1","mine2","mine3"].includes(s.location);
const shopRoom=Array.from({length:10},(_,y)=>y===0||y===9?"WWWWWWWWWWWWWW":"WGGGGGGGGGGGGW");

export const mapFor=s=>customMap(s,baseMapFor(s));