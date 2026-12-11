import { fireEvent, render, screen } from "@testing-library/react";

import { fallbackMessages } from "i18n/fallbackMessages";
import { DEFAULT_LOCALE } from "i18n/locales";

import GlobalError from "app/global-error";

jest.mock("next/font/local", () => () => ({ variable: "font" }));

const root = document.documentElement;

// it replaces the whole document, so it renders into the document itself
const renderPage = (retry: () => void = jest.fn()) =>
    render(<GlobalError retry={retry} />, { container: document });

describe("global-error", () => {
    it("should keep the theme the page shows", () => {
        root.dataset.theme = "light";

        renderPage();

        expect(root).toHaveAttribute("data-theme", "light");
        expect(root).toHaveAttribute("lang", DEFAULT_LOCALE);
    });

    it("should show the error in the default language", () => {
        renderPage();

        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
            fallbackMessages.error.heading,
        );
    });

    it("should retry the render", () => {
        const retry = jest.fn();

        renderPage(retry);
        fireEvent.click(
            screen.getByRole("button", { name: fallbackMessages.error.retry }),
        );

        expect(retry).toHaveBeenCalledTimes(1);
    });
});
