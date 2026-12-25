import "./scheme-interpreter-question.js";
import { testInterpreterQuestion } from "../../test-helpers/interpreter-question.js";

testInterpreterQuestion("scheme", "(define x 6)", "x", "(+ x 1)");
