"use client";

import { GLYPHS, SEPARATOR } from "constants/glyphs";

import { useClock } from "hooks/useClock";

import { joinParts } from "utils/joinParts";

import styles from "./StatusLine.module.scss";

export interface StatusLineProps {
    availability: string;
    city: string;
    timeZone: string;
}

// the local time arrives after hydration; until then, and without JavaScript, a placeholder holds its place
export const StatusLine = ({
    availability,
    city,
    timeZone,
}: StatusLineProps) => {
    const time = useClock(timeZone);

    return (
        <p className={styles["status-line"]}>
            <span className={styles["status-line__dot"]} />
            <span>
                {`${joinParts([availability, city])}${SEPARATOR}`}
                <span>{time ?? GLYPHS.clock}</span>
            </span>
        </p>
    );
};
