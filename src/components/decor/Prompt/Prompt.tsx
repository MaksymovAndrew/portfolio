import { GLYPHS } from "constants/glyphs";

import { ArrowRight } from "components/icons/ArrowRight";

import styles from "./Prompt.module.scss";

// what a terminal line starts with, before the command
export const Prompt = () => (
    <>
        <span className={styles.prompt}>
            <ArrowRight className={styles.prompt__mark} />{" "}
        </span>
        <span className={styles.prompt__home}>{`${GLYPHS.home} `}</span>
    </>
);
