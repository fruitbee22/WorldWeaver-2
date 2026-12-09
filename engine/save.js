import {validate} from "./state.js";
export const KEY="worldweaver2.save";
export function encode(s){return JSON.stringify(validate(s))}
export function decode(raw){return validate(JSON.parse(raw))}
export function save(s,storage=localStorage){storage.setItem(KEY,encode(s))}
export function load(storage=localStorage){const raw=storage.getItem(KEY);return raw===null?null:decode(raw)}
