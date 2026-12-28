import { toHex, toHexByte, toRgb } from "utils/color";

const PERCENT = 100;
const CHANNEL_MAX = 255;

// the image renderer knows no color-mix(): a theme colour over transparent, written as #RRGGBBAA
export const withAlpha = (hex: string, percent: number): string =>
    `${toHex(toRgb(hex))}${toHexByte((percent / PERCENT) * CHANNEL_MAX)}`;
