import type { Content } from "types/content";

import { LocaleSwitcher } from "components/controls/LocaleSwitcher";
import { ThemeToggle } from "components/controls/ThemeToggle";
import { localeLinks } from "i18n/paths";

import type { NavItem } from "utils/navItems";

import styles from "./PageSettings.module.scss";

export interface PageSettingsProps {
    content: Content;
    navItems: readonly NavItem[];
}

// the languages and the theme, the same in the left column and in the top bar; the parent lays them out
export const PageSettings = ({ content, navItems }: PageSettingsProps) => {
    const { locale, ui } = content;

    return (
        <>
            <LocaleSwitcher
                links={localeLinks(locale)}
                label={ui.languages}
                sections={navItems.map((item) => item.id)}
            />
            <span
                className={styles["page-settings__separator"]}
                aria-hidden="true"
            />
            <ThemeToggle label={ui.theme} />
        </>
    );
};
