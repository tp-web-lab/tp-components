import "./prolog-interpreter-question.js";
import { testInterpreterQuestion } from "../../test-helpers/interpreter-question.js";

testInterpreterQuestion(
	"prolog",
	"number_of_items(6).",
	"number_of_items(X).",
	"number_of_items(7).",
);
