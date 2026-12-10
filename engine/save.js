import {validate} from "./state.js";
export const KEY="worldweaver2.save";
export function encode(s){return JSON.stringify(validate(s))}
export function decode(raw){return validate(JSON.parse(raw))}
export function save(s,storage=localStorage){storage.setItem(KEY,encode(s))}
export function load(storage=localStorage){const raw=storage.getItem(KEY);return raw===null?null:decode(raw)}

export const SLOT_KEY="worldweaver2.slots";
export function slots(storage=localStorage){const raw=storage.getItem(SLOT_KEY);if(raw)return JSON.parse(raw);const old=load(storage);return {active:1,entries:old?{"1":{state:old,updated:Date.now()}}:{}}}
export function writeSlot(id,s,storage=localStorage){if(!Number.isInteger(id)||id<1||id>5)throw Error("Invalid slot");const data=slots(storage);data.entries[id]={state:validate(s),updated:Date.now()};data.active=id;storage.setItem(SLOT_KEY,JSON.stringify(data));save(s,storage);return data}
export function readSlot(id,storage=localStorage){const entry=slots(storage).entries[id];return entry?validate(entry.state):null}
