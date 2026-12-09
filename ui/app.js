import {newGame} from "../engine/state.js";import {save,load,encode,decode} from "../engine/save.js";
let state=newGame();const el=id=>document.getElementById(id);function render(){el("status").textContent=state.player.name+" • Day "+state.clock.day+" • Level "+state.player.level+" • Energy "+state.player.energy+" • "+state.location}
function run(fn){try{fn();render()}catch(e){el("message").textContent=e.message}}
run(()=>{state=load()??state});render();
el("save").onclick=()=>run(()=>{save(state);el("message").textContent="Saved on this device."});
el("load").onclick=()=>run(()=>{const s=load();if(!s)throw Error("No saved game");state=s;el("message").textContent="Loaded."});
el("export").onclick=()=>run(()=>{const url=URL.createObjectURL(new Blob([encode(state)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="worldweaver-save.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
el("import").onchange=async e=>{try{const file=e.target.files[0];if(!file)return;const next=decode(await file.text());if(!confirm("Replace current progress with this save?"))return;save(next);state=next;render();el("message").textContent="Imported."}catch(err){el("message").textContent=err.message}finally{e.target.value=""}};
