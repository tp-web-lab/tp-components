import { expect, it } from "vitest";
import "./latex-multi-pages.js";

import { testLatexReader } from "../../test-helpers/latex-reader.js";

testLatexReader("tp-latex-multi-pages");
it("keeps the chapter fragment when creating a route relative to the course", () => {
	const reader = document.createElement("tp-latex-multi-pages");
	reader.repository = "/course";
	expect(reader.globalListHref("/course/chapter.tex#area")).toBe(
		"#/chapter.tex#area",
	);
});
