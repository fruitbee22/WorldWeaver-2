export const seasons=["Spring","Summer","Autumn","Winter"];
export function calendar(clock){const d=clock.day-1;return {year:Math.floor(d/112)+1,season:seasons[Math.floor(d/28)%4],day:d%28+1}}
export function advance(clock,minutes){if(!Number.isSafeInteger(minutes)||minutes<0)throw Error("Invalid duration");const total=clock.minute+minutes;return {day:clock.day+Math.floor(total/1440),minute:total%1440}}
export function formatClock(clock){const c=calendar(clock),h=Math.floor(clock.minute/60);return c.season+" "+c.day+", Year "+c.year+" · "+(h%12||12)+":"+String(clock.minute%60).padStart(2,"0")+(h<12?" AM":" PM")}
