import { APP_VERSION } from "config/app";
import type { Content } from "types/content";

import { MotionToggle } from "components/controls/MotionToggle";

import { fillTemplate } from "utils/inline";
import { joinParts } from "utils/joinParts";

import styles from "./Footer.module.scss";

export interface FooterProps {
    content: Content;
}

const VERSION = `v${APP_VERSION}`;

export const Footer = ({ content }: FooterProps) => {
    const { profile, site, ui } = content;

    return (
        <footer className={styles.footer}>
            <div className={styles.footer__row}>
                <span>
                    {fillTemplate(site.footerCredit, { name: profile.name })}
                </span>
                <span className={styles.footer__meta}>
                    <MotionToggle labels={ui.motion} />
                    <span>{joinParts([VERSION, ...site.footerStack])}</span>
                </span>
            </div>
        </footer>
    );
};
