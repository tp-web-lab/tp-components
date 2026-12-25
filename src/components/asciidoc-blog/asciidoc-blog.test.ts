import { required } from "../../test-helpers/required.js";
import "./asciidoc-blog.js";
import { testBlog } from "../../test-helpers/blog.js";
import manifest from "./asciidoc-blog.json";

testBlog("tp-asciidoc-blog", required(manifest.examples[0]).code);
