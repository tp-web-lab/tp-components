import { required } from "../../test-helpers/required.js";
import "./html-blog.js";
import { testBlog } from "../../test-helpers/blog.js";
import manifest from "./html-blog.json";

testBlog("tp-html-blog", required(manifest.examples[0]).code);
