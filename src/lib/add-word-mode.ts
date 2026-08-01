export type AddMode = "single" | "list";
export function selectAddMode(_current: AddMode, requested: AddMode): AddMode { return requested; }
