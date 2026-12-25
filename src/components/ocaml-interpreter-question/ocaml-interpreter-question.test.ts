import "./ocaml-interpreter-question.js";
import { testInterpreterQuestion } from "../../test-helpers/interpreter-question.js";

testInterpreterQuestion("ocaml", "let x = 6;;", "x;;", "x + 1;;");
