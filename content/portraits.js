// Explicit registry: add actual asset paths here when imported.
export const portraits={};
export function portrait(character,expression){return portraits[character]?.[expression]??portraits[character]?.neutral??null}
