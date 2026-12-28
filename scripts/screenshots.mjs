// Draws the README screenshots: the first screen of the default language in both themes, from the last production build.
import { mkdirSync } from "node:fs";
import path from "node:path";

import { chromium } from "@playwright/test";

import { STORAGE_KEYS } from "../src/constants/storage.ts";
import { fromRoot, rootDir } from "./lib/paths.mjs";
import { withServer } from "./lib/server.mjs";

const outDir = fromRoot("docs", "screenshots");

// not 3000, 3100 or 3101: the development servers, the browser tests and Lighthouse take them
const PORT = 3102;
const VIEWPORT = { width: 1440, height: 900 };
// the first screen down to the skills, before the first section begins
const FRAME = { x: 0, y: 0, width: VIEWPORT.width, height: 515 };
const THEMES = ["dark", "light"];

// the stored choices the pre-paint script applies: the theme, and paused motion so drifting parts hold still
const storeChoices = ([themeKey, theme, motionKey]) => {
    localStorage.setItem(themeKey, theme);
    localStorage.setItem(motionKey, "off");
};

const shoot = async (browser, baseUrl, theme) => {
    const context = await browser.newContext({ viewport: VIEWPORT });

    try {
        await context.addInitScript(storeChoices, [
            STORAGE_KEYS.theme,
            theme,
            STORAGE_KEYS.motion,
        ]);

        const page = await context.newPage();

        await page.goto(baseUrl);
        await page.waitForLoadState("networkidle");
        // runs in the page, where the document is the window's
        await page.evaluate(async () => {
            const { document } = globalThis;

            await document.fonts.ready;
            // the first screen rises in; a cancelled animation counts as done
            await Promise.allSettled(
                document
                    .getAnimations()
                    .filter(
                        (animation) =>
                            animation.effect?.getComputedTiming().iterations !==
                            Infinity,
                    )
                    .map((animation) => animation.finished),
            );
        });
        await page.screenshot({
            path: path.join(outDir, `${theme}.png`),
            clip: FRAME,
        });
    } finally {
        await context.close();
    }
};

const shootAll = async (baseUrl) => {
    const browser = await chromium.launch();

    try {
        for (const theme of THEMES) {
            await shoot(browser, baseUrl, theme);
        }
    } finally {
        await browser.close();
    }
};

try {
    mkdirSync(outDir, { recursive: true });
    await withServer(PORT, shootAll);
    console.log(`Screenshots: ${path.relative(rootDir, outDir)}`);
} catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
}
