import { render, screen } from "@testing-library/react";

import { ExternalLink } from "components/ui/ExternalLink";

const HINT = "(opens in a new tab)";

describe("ExternalLink", () => {
    it("should open in a new tab and say so after its name", () => {
        render(
            <ExternalLink href="https://example.com" hint={HINT}>
                Example
            </ExternalLink>,
        );

        const link = screen.getByRole("link", { name: `Example ${HINT}` });

        expect(link).toHaveAttribute("href", "https://example.com");
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noreferrer");
    });
});
