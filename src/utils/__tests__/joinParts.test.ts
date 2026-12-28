import { GLYPHS } from "constants/glyphs";

import { joinParts } from "utils/joinParts";

describe("joinParts", () => {
    it("should join the parts in order", () => {
        expect(joinParts(["one", "two", "three"])).toBe(
            `one ${GLYPHS.separator} two ${GLYPHS.separator} three`,
        );
    });

    it("should leave no separator for an unknown part", () => {
        expect(joinParts([null, "two", null])).toBe("two");
    });
});
