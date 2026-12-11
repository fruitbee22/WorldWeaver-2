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
 // Walkable existing path along the south bank, styled as a wooden boardwalk.
 if(park)for(let x=23;x<=32;x++){if(map[14]?.[x]!=="P")continue;const a=x*16,b=14*16;r(a,b,16,16,"#9d7045");for(let i=0;i<16;i+=4){r(a,b+i,16,1,"#65492f");r(a,b+i+1,16,1,"#c29a62")}r(a,b,16,2,"#6f5034");r(a,b+14,16,2,"#6f5034");if(x%2===1){r(a+1,b-2,3,5,"#68492e");r(a+1,b+13,3,5,"#68492e")}}
}

export function drawFarmRiver(c,map){drawPond(c,map,false);for(let y=14;y<=16;y++){const center=55+Math.round(2*Math.sin(y/5));for(let x=center-1;x<=center+1;x++){const a=x*16,b=y*16;c.fillStyle="#9d7045";c.fillRect(a,b,16,16);for(let i=0;i<16;i+=4){c.fillStyle="#67482f";c.fillRect(a+i,b,1,16);c.fillStyle="#c39b64";c.fillRect(a+i+1,b,1,16)}if(y===14||y===16){c.fillStyle="#65482e";c.fillRect(a,b+(y===14?0:13),16,3)}}}}
