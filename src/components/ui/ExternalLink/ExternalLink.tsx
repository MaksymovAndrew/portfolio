import type { ReactNode } from "react";

import styles from "./ExternalLink.module.scss";

export interface ExternalLinkProps {
    href: string;
    hint: string;
    className?: string;
    children: ReactNode;
}

// leads off the site: a new tab, and the hint a screen reader says after the name; the caller owns the look
export const ExternalLink = ({
    href,
    hint,
    className,
    children,
}: ExternalLinkProps) => (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
        {children}
        <span className={styles["external-link__hint"]}>{` ${hint}`}</span>
    </a>
);
