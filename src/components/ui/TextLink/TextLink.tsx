import type { ReactNode } from "react";

import { ArrowUpRight } from "components/icons/ArrowUpRight";
import { ExternalLink } from "components/ui/ExternalLink";

import { cx } from "utils/cx";

import styles from "./TextLink.module.scss";

export interface TextLinkProps {
    href: string;
    externalHint: string;
    variant?: "regular" | "small";
    className?: string;
    children: ReactNode;
}

// an external link drawn on its own, outside a text, with an arrow
export const TextLink = ({
    href,
    externalHint,
    variant = "regular",
    className,
    children,
}: TextLinkProps) => (
    <ExternalLink
        href={href}
        hint={externalHint}
        className={cx(
            styles["text-link"],
            variant === "small" ? styles["text-link--small"] : null,
            className,
        )}
    >
        {children}
        <ArrowUpRight className={styles["text-link__arrow"]} />
    </ExternalLink>
);
