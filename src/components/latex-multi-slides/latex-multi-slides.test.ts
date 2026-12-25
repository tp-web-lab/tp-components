import { expect, it } from "vitest";
import "./latex-multi-slides.js";

import { testLatexReader } from "../../test-helpers/latex-reader.js";

testLatexReader("tp-latex-multi-slides");
it("supports timed and manual progression and rejects invalid intervals", () => {
	const reader = document.createElement("tp-latex-multi-slides");
	expect(reader.auto).toBe("");
	reader.auto = "timing";
	reader.timing = 1200;
	expect(reader.auto).toBe("timing");
	expect(reader.timing).toBe(1200);
	reader.timing = -1;
	expect(reader.timing).toBe(5000);
	reader.auto = "";
	expect(reader.hasAttribute("auto")).toBe(false);
});
