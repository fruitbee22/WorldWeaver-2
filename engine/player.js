export const MAX_ENERGY=100;
export function spendEnergy(s,n){if(!Number.isSafeInteger(n)||n<0||s.player.energy<n)throw Error("Not enough energy or invalid cost");return {...s,player:{...s.player,energy:s.player.energy-n}}}
export function gainXP(s,n){if(!Number.isSafeInteger(n)||n<0)throw Error("Invalid XP");let xp=s.player.xp+n,level=s.player.level;while(xp>=level*100){xp-=level*100;level++}return {...s,sp:(s.sp??Math.max(0,(s.player.level-1)*30))+(level-s.player.level)*30,player:{...s.player,xp,level}}}
export function sleep(s){if(s.location!=="farm")throw Error("Return to the farm to sleep");return {...s,clock:{day:s.clock.day+(s.clock.minute<480?0:1),minute:480},player:{...s.player,energy:MAX_ENERGY}}}
