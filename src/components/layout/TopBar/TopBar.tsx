import type { Content } from "types/content";

import { CvLink } from "components/controls/CvLink";
import { MenuSheet } from "components/controls/MenuSheet";
import { PageSettings } from "components/controls/PageSettings";
import { StatusLine } from "components/decor/StatusLine";
import { localePath } from "i18n/paths";

import { cx } from "utils/cx";
import { buildNavItems } from "utils/navItems";

import styles from "./TopBar.module.scss";

export interface TopBarProps {
    content: Content;
    // the 404 and error pages: no sections to list, so no menu, and the bar at every width
    variant?: "page" | "system";
}

export const TopBar = ({ content, variant = "page" }: TopBarProps) => {
    const { locale, profile, ui } = content;
    const navItems = variant === "page" ? buildNavItems(content) : [];

    return (
        <header
            className={cx(
                styles["top-bar"],
                variant === "system" ? styles["top-bar--system"] : null,
            )}
            aria-label={ui.topBar}
        >
            <a href={localePath(locale)} className={styles["top-bar__logo"]}>
                {profile.initials}
                <span className={styles["top-bar__name"]}>
                    {` ${profile.name}`}
                </span>
            </a>
            <div className={styles["top-bar__controls"]}>
                <PageSettings content={content} navItems={navItems} />
                {variant === "page" && (
                    <MenuSheet
                        items={navItems}
                        labels={{
                            open: ui.menu.open,
                            title: ui.menu.title,
                            close: ui.close,
                            sections: ui.sections,
                        }}
                    >
                        <CvLink cv={profile.cv} />
                        <StatusLine
                            availability={profile.availability}
                            city={profile.city}
                            timeZone={profile.timeZone}
                        />
                    </MenuSheet>
                )}
            </div>
        </header>
    );
};
