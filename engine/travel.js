import {locations} from "../content/locations.js";import {advance} from "./clock.js";
export function travel(state,destination){const cost=locations[state.location]?.routes[destination];if(!Number.isInteger(cost))throw Error("Location not reachable");return {...state,location:destination,clock:advance(state.clock,cost)}}
