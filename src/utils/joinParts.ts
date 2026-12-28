import { SEPARATOR } from "constants/glyphs";

// the known parts in order, "Example Academy · May 2024"; an unknown one leaves no separator behind
export const joinParts = (parts: readonly (string | null)[]): string =>
    parts.filter((part) => part !== null).join(SEPARATOR);
