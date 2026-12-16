/** @module components/restructuredtext-blog @summary Paginated restructuredtext blog with article filters and a reader. */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-markup-blog
 * @summary Paginated markup articles with category and tag filters.
 */
// tp-docgen:dependencies:end

import {
	type TpBlogLanguage,
	TpMarkupBlog,
} from "../markup-blog/markup-blog.js";
/**
 * The custom `<tp-restructuredtext-blog>` element lists dated articles with summaries, category and tag filters, pagination and a reader.
 *
 * @tagname tp-restructuredtext-blog
 * @accessibility Marks the article list busy while loading and labels the article pagination navigation.
 * @accessibilityresponsibility Provide distinct article titles, descriptive summaries and meaningful category names.
 * @summary Lists dated articles with summaries, category and tag filters, pagination and a reader.
 * @attr {string} src = "" - URL of the markup index; relative article paths resolve against this file.
 * @attr {string} value = "" - Inline markup index, used when src is absent; takes precedence over the internal script.
 * @attr {number} page-size = 5 - Maximum articles per list page; positive integers only, otherwise five.
 * @attr {string} category = "" - Exact category filter; empty includes every category.
 * @attr {string} tag = "" - Exact tag filter; combined with the category filter.
 * @attr {number} page = 1 - One-based list page, clamped to the filtered page count.
 * @attr {string} article = "" - Article identifier to open; empty shows the filtered list.
 * @event tp-restructuredtext-blog-load Emitted after the index is parsed successfully; count is the number of articles.
 * @eventdetail tp-restructuredtext-blog-load { count: number }
 * @event tp-restructuredtext-blog-open Emitted after an article is displayed; id identifies the article.
 * @eventdetail tp-restructuredtext-blog-open { id: string }
 * @event tp-restructuredtext-blog-error Emitted when loading or parsing fails; message describes the failure.
 * @eventdetail tp-restructuredtext-blog-error { message: string }
 * @see tp-markup-blog - Mix article languages and share the blog index format.
 * @example
 * <tp-restructuredtext-blog page-size="2">
 *   <script type="tp/restructuredtext">
 *     Blog
 *     ====
 *
 *     A small garden
 *     --------------
 *
 *     Id
 *        garden
 *
 *     Date
 *        2026-06-03
 *
 *     Summary
 *        Three ideas for a greener balcony.
 *
 *     Categories
 *        Life
 *
 *     Tags
 *        plants, outdoors
 *
 *     Start with herbs, choose a sunny spot, and water regularly.
 *
 *     Learning together
 *     -----------------
 *
 *     Id
 *        learning
 *
 *     Date
 *        2026-06-02
 *
 *     Summary
 *        Notes from our first workshop.
 *
 *     Categories
 *        Learning
 *
 *     Tags
 *        community, ideas
 *
 *     A short shared exercise makes a good starting point for discussion.
 *
 *     Welcome
 *     -------
 *
 *     Id
 *        welcome
 *
 *     Date
 *        2026-06-01
 *
 *     Summary
 *        What you will find in this blog.
 *
 *     Categories
 *        Life
 *
 *     Tags
 *        community
 *
 *     We share practical ideas and small discoveries. Come back for the next article.
 *   </script>
 * </tp-restructuredtext-blog>
 */
export class TpRestructuredTextBlog extends TpMarkupBlog {
	protected override get fixedLanguage(): TpBlogLanguage {
		return "restructuredtext";
	}
}
if (!customElements.get("tp-restructuredtext-blog"))
	customElements.define("tp-restructuredtext-blog", TpRestructuredTextBlog);
declare global {
	interface HTMLElementTagNameMap {
		"tp-restructuredtext-blog": TpRestructuredTextBlog;
	}
}
