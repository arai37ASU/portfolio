// Anything not yet supplied is { pending: "what's needed" }, so nothing can be invented by accident.
// Search this folder for "pending:" to list what's left before launch.
export type Filled = string | { pending: string };
