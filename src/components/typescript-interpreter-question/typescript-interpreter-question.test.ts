import "./typescript-interpreter-question.js";
import { testInterpreterQuestion } from "../../test-helpers/interpreter-question.js";

testInterpreterQuestion("typescript", "const x: number = 6;", "x", "x + 1");
