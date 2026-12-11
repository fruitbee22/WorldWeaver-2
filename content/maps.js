import {townMaps} from "./town.js?v=032";
export const farm=["TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT","TGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGT","TGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGT","TGGHHHHHHHHGGGGGGGGGGGGGGGGGGGGT","TGGHHHHHHHHGGGGGGGGGGGGGGGGGGGGT","TGGHHHHHHHHGGGGGGGGGGGGGGGGGGGGT","TGGHHHHHHHHGGGGGGGGGGGGGGGGGGGGT","TGGHHHHHHHHGGGGGGGGGGGGGGGGGGGGT","TGGGPPPPPPGGGGGGGGGGGGGGGGGGGGGT","TGGGPPPPPPGGGGGGGGGGGGGGGGGGGGGT","TGGGPPPPPPGGGGGGGGGGGGGGGGGGGGGT","TGGGGPPPGGGGGGGGGGGGGGGGGGGGGGGT","TGGGGPPPGGGGGGGGGGGGGGGGGGGGGGGT","TGGGGPPPGGGGGGGGGGGGGGGGGGGGGGGT","TGGGGPPPPPPPPPPPPPPPPPPPPPPGGGGT","TGGGGPPPPPPPPPPPPPPPPPPPPPPGGGGT","TGGGGPPPPPPPPPPPPPPPPPPPPPPGGGGT","TGGGGGGGGGGGGGGGGGGGGGGGPPPGGGGT","TGGGGGGGGGGGGGGGGGGGGGGGPPPGGGGT","TGGGGGGGGGGGGGGGGGGGGGGGPPPGGGGT","TGGGGGGGGGGGGGGGGGGGGGGGPPPGGGGT","TGGGGGGGGGGGGGGGGGGGGGGGPPPGGGGT","TGGGGGGGGGGGGGGGGGGGGGGGPPPGGGGT","TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT"];
export const house=["WWWWWWWWWWWWWWWWWWWW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGGGGGGGGGGGGGW","WGGGGGGWGGGGWGGGGGGW","WWWGWWWWWGWWWWWGWWWW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGGGGGGGGGGGGGW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGGGGGGGGGGGGGW","WGGGGGGGGGGGGGGGGGGW","WGGGGGGGGGGGGGGGGGGW","WWWWWWWWWDWWWWWWWWWW"];export const upstairs=["WWWWWWWWWWWWWWWWWWWW","WGGGGGGWGGGGWGGGGGGW","WGBGGGGWGGGGWGGBGGGW","WGBGGGGWGGGGWGGBGGGW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGGGGGGGGGGGGGW","WGGGGGGWGGGGWGGGGGGW","WWWGWWWWWGWWWWWGWWWW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGGGGGGGGGGGGGW","WGGGGGGWGGGGWGGGGGGW","WGGGGGGGGGGGGGGGGGGW","WGGGGGGGGGGGGGGGGGGW","WGGGGGGGGGGGGGGGGGGW","WWWWWWWWWWWWWWWWWWWW"];export const village=["TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT","TGGGGGGGGGGGGGGGGGGGGGGGGGGGGT","TGGGGGGGGGGGGGGGGGGGGGGGGGGGGT","TGGGHHHHHHHHGGGGGGGHHHHHHHGGGT","TGGGHHHHHHHHGGGGGGGHHHHHHHGGGT","TGGGHHHHHHHHGGGGGGGHHHHHHHGGGT","TGGGHHHHHHHHGGGGGGGHHHHHHHGGGT","TGGGHHHHHHHHGGGGGGGHHHHHHHGGGT","TGGGGGPPPPGGGGGGGGGGGPPPGGGGGT","TGGGGGPPPPGGPPPPPPPGGPPPGGGGGT","TGGGGGPPPPPPPPPPPPPPPPPPGGGGGT","TGGGGGPPPPPPPPPPPPPPPPPPGGGGGT","TGGGGGPPPPPPPPPPPPPPPPPPGGGGGT","TGGGGGPPPPPPPPPPPPPPPPPPGGGGGT","TGGGGGPPPPGGPPPPPPPGGGGGGGGGGT","TGGGGGPPPPGGPPPPPPPGGGGGGGGGGT","TGGGGGPPPPGGPPPPPPPGGGGGGGGGGT","TGGGGGPPPPGGGGGGGGGGGGGGGGGGGT","TGGGGGPPPPGGGGGGGGGGGGGGGGGGGT","TGGGGGPPPPGGGGGGGGGGGGGGGGGGGT","TGGGGGGGGGGGGGGGGGGGGGGGGGGGGT","TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT"];const originalFarm=farm.slice();farm.splice(0,farm.length,...Array.from({length:40},(_,y)=>Array.from({length:48},(_,x)=>{if(x===0||y===0||x===47||y===39)return "T";const old=originalFarm[y]?.[x];if(old&&old!=="T")return old;if((y>=15&&y<=16&&x>=26&&x<=38)||(x>=24&&x<=26&&y>=23&&y<=34)||(y>=33&&y<=34&&x>=10&&x<=38))return "P";return "G"}).join("")));for(const [x,y,w,h] of [[9,18,9,5],[19,19,5,4]])for(let j=y;j<y+h;j++)farm[j]=farm[j].slice(0,x)+"W".repeat(w)+farm[j].slice(x+w);// Eastern meadow expansion: all original cultivable tiles remain unchanged.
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
export const barn=Array.from({length:10},(_,y)=>y===0||y===9?"WWWWWWWWWWWWWW":"WGGGGGGGGGGGGW");export const coop=Array.from({length:7},(_,y)=>y===0||y===6?"WWWWWWWWW":"WGGGGGGGW");// Break the former eastern boundary into irregular woodland groves.
for(let y=1;y<39;y++){
 const row=farm[y].split("");
 row[47]="G";
 if(y<14||y>16){
 const groves=[[2,5,48],[8,11,49],[20,23,48],[27,32,49],[35,38,48]];
 for(const [lo,hi,cx] of groves)if(y>=lo&&y<=hi){
 for(let x=47;x<=cx+2;x++)if(row[x]==="G"&&Math.abs(x-cx)+Math.abs(y-(lo+hi)/2)<3.5)row[x]="T";
 }
 }
 farm[y]=row.join("");
}
const connectedFarm=farm.map((row,y)=>y>=14&&y<=16?row.slice(0,25)+"P".repeat(23)+row.slice(48):row);
function farmFor(s){return connectedFarm.map((row,y)=>{let out=row.split("");for(let x=47;x<=51;x++)if(out[x]==="T"&&(s.plots?.[x+","+y]||s.sprinklers?.[x+","+y]))out[x]="G";if(y<14||y>16)return out.join("");for(let x=25;x<47;x++)if(farm[y][x]==="G"&&(s.plots?.[x+","+y]||s.sprinklers?.[x+","+y]))out[x]="G";return out.join("");});}
export const mapFor=s=>['storeInterior',"bakeryInterior","tailorInterior",'smithInterior'].includes(s.location)?shopRoom:s.location==="barn"?barn:s.location==="coop"?coop:s.location==="house"?house:s.location==="upstairs"?upstairs:townMaps[s.location]??farmFor(s);export const graphical=s=>["storeInterior","bakeryInterior","tailorInterior","smithInterior","farm","house","upstairs","barn","coop","village","residential","park","mine1","mine2","mine3"].includes(s.location);
const shopRoom=Array.from({length:10},(_,y)=>y===0||y===9?"WWWWWWWWWWWWWW":"WGGGGGGGGGGGGW");
