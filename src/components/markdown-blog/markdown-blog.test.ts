import { required } from "../../test-helpers/required.js";
import "./markdown-blog.js";
import { testBlog } from "../../test-helpers/blog.js";
import manifest from "./markdown-blog.json";

testBlog("tp-markdown-blog", required(manifest.examples[0]).code);
