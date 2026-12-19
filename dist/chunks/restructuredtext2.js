import{getComponentSourceBaseUrl as e,resolveComponentSourceUrl as t}from"../utilities/source-url.js";import{fetchSourceFile as n}from"../utilities/source-file.js";import{componentScriptSelector as r}from"../utilities/component-script.js";import{dedent as i}from"../utilities/code.js";import{TpRenderable as a}from"../components/base/base.js";import{DeferredVisibility as o}from"../utilities/deferred-visibility.js";import{t as s}from"./tool-loading.js";import{numberPageHtml as c}from"../utilities/book-numbering.js";import{expandMarkupIncludes as l}from"../utilities/markup-includes.js";import{t as u}from"./restructuredtext3.js";var d=new Set(`a.abbr.address.area.article.aside.audio.b.base.bdi.bdo.blockquote.body.button.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.head.hgroup.i.iframe.ins.kbd.label.legend.li.main.map.mark.menu.meter.nav.object.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.script.section.select.slot.small.span.strong.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.u.ul.var.video.input.img.br.hr.html.link.meta.noscript.param.source.style.track.title.wbr`.split(`.`)),f=new Set(`a.abbr.audio.b.bdi.bdo.br.button.canvas.cite.code.data.datalist.del.dfn.em.embed.i.iframe.img.input.ins.kbd.label.map.mark.meter.noscript.object.output.picture.progress.q.rp.rt.ruby.s.samp.select.slot.small.source.span.strong.sub.sup.template.textarea.time.track.u.var.video.wbr`.split(`.`)),p=new Set(`heading-level.heading-levels.list-options.media.admonition.attention.caution.class.code.code-block.compound.container.contents.csv-table.danger.date.default-role.epigraph.error.figure.footer.header.highlights.hint.image.important.include.line-block.list-table.math.meta.note.parsed-literal.pull-quote.raw.replace.role.rubric.sectnum.section-numbering.sidebar.table.tip.title.topic.unicode.warning`.split(`.`)),m=new Set([`abbreviation`,`ab`,`acronym`,`ac`,`code`,`emphasis`,`literal`,`math`,`pep-reference`,`pep`,`rfc-reference`,`rfc`,`strong`,`subscript`,`sub`,`superscript`,`sup`,`title-reference`,`title`,`t`,`raw`]),h=/^\s*\.\.\s+([a-z][a-z\d.-]*)::/gim,g=/:([a-z][a-z\d.-]*):`/gi,_=/^\s*\.\.\s+role::\s+[a-z][a-z\d.-]*\(([a-z][a-z\d.-]*)\)/gim;function v(e){return!p.has(e)&&(d.has(e)||e.includes(`-`))}function y(e){return!m.has(e)&&(f.has(e)||e.includes(`-`))}function b(e){let t=new Set;for(let n of e.matchAll(h)){let e=n[1]?.toLowerCase();e!==void 0&&v(e)&&t.add(e)}return[...t]}function x(e){let t=new Set;for(let n of[g,_])for(let r of e.matchAll(n)){let e=r[1]?.toLowerCase();e!==void 0&&y(e)&&t.add(e)}return[...t]}var S=`ab ac accumsan accusamus accusantium ad adipisci adipiscing adipisicing aenean alias aliqua aliquam aliquet aliquid aliquip amet amicitia amor anim animi ante aperiam aptent architecto arcu asperiores aspernatur assumenda at atque auctor augue aut aute autem ave beatae benignus bibendum blandit blanditiis brest breizh cillum class commodi commodo condimentum congue consectetur consequat consequatur consequuntur conubia convallis corporis corrupti cras cubilia culpa cum cumque cupidatat cupiditate curabitur curae cursus dapibus debitis delectus deleniti deserunt diam dicta dictum dictumst dignissim dignissimos dis distinctio do dolor dolore dolorem doloremque dolores doloribus dolorum donec ducimus dui duis ea eaque earum efficitur egestas eget eius eiusmod eleifend elementum eligendi elit enib enim enise enit enivl eos erat eros error esse est et etiam eu euismod eum eveniet ex excepteur excepturi exercitation exercitationem expedita explicabo facere facilis facilisi facilisis fames faucibus felicitas felis fermentum feugiat finibus fringilla fuga fugiat fugit fusce gratias gravida habitant habitasse hac hamburgefons hamburgefonstiv hamburgevons harum hendrerit hic himenaeos homo iaculis id illo illum impedit imperdiet in inceptos incididunt incidunt integer interdum inventore ipsa ipsam ipsum irure iste itaque ite iure iusto justo labore laboriosam laboris laborum lacinia lacus laoreet laudantium lectus leo libero ligula litora lobortis lorem luctus maecenas magna magnam magni magnis maiores malesuada massa mattis mauris maxime maximus metus mi minim minima minus modi molestiae molestias molestie mollis mollit mollitia montes morbi mus nam nascetur natoque natus nec necessitatibus nemo neque nesciunt netus nibh nihil nisi nisl nobis non nostra nostrud nostrum nulla nullam numquam nunc obcaecati occaecat odio odit officia officiis omnis onu optio orci ornare pariatur parturient pax pellentesque penatibus per perferendis perspiciatis pharetra phasellus placeat placerat platea porro porta porttitor possimus posuere praesent praesentium pretium primis proident proin provident pulvinar purus quae quaerat quam quas quasi qui quia quibusdam quidem quis quisquam quisque quo quod quos ratione recusandae reiciendis rem repellat repellendus reprehenderit repudiandae rerum rhoncus ridiculus risus rutrum saepe sagittis salus salve sapien sapiente scelerisque sed sem semper senectus sequi similique sint sit sociis sociosqu sodales sollicitudin soluta sunt suscipit suspendisse taciti tellus tempor tempora tempore temporibus tempus tenetur tincidunt torquent tortor totam tristique turpis ubo ullam ullamco ullamcorper ultrices ultricies unde unesco urna ut vale varius vehicula vel velit venenatis veniam veritatis vero vestibulum vitae vivamus viverra voluptas voluptate voluptatem voluptates voluptatibus voluptatum volutpat vulputate`.split(` `),C=`
import html
import json
import re
import doctest
from io import StringIO
from types import SimpleNamespace

from docutils import nodes, utils
from docutils.core import publish_doctree, publish_parts
from docutils.writers.html5_polyglot import HTMLTranslator, Writer
from docutils.parsers.rst import Directive, directives, roles
from docutils.parsers.rst.directives.body import MathBlock

from docutils.parsers.rst.directives.tables import ListTable, RSTTable

${String.raw`
import random

class Lorem(Directive):
    optional_arguments = 1
    option_spec = dict.fromkeys(
        ("type", "length", "wordspersentence", "words-per-sentence",
         "sentencesperparagraph", "sentences-per-paragraph"), directives.unchanged_required
    )
    option_spec["seed"] = int
    dictionary = ${JSON.stringify(S)}

    @staticmethod
    def seeded(state):
        mask = 0xffffffff
        while True:
            state = (state + 0x6d2b79f5) & mask
            value = ((state ^ (state >> 15)) * (state | 1)) & mask
            value ^= (value + ((value ^ (value >> 7)) * (value | 61))) & mask
            yield (value ^ (value >> 14)) / 4294967296

    def run(self):
        opts = self.options
        kind = self.arguments[0] if self.arguments else opts.get("type", "p")
        words = opts.get("wordspersentence", opts.get("words-per-sentence", "4-16"))
        sentences = opts.get("sentencesperparagraph", opts.get("sentences-per-paragraph", "3-6"))
        # Reuse the fragment when Docutils reads the source again for HTML.
        key = (self.lineno, self.block_text)
        if key in lorem_fragments:
            return [nodes.raw("", lorem_fragments[key], format="html")]
        draw = self.seeded(opts["seed"]).__next__ if "seed" in opts else random.random
        remaining = 100000

        def count(spec):
            nonlocal remaining
            match = re.fullmatch(r"(\d+)\s*-\s*(\d+)", spec)
            if match:
                low, high = sorted(map(int, match.groups()))
                size = low + int(draw() * (high - low + 1))
            else:
                size = max(0, int(spec)) if re.fullmatch(r"-?\d+", spec) else 1
            remaining -= size
            if remaining < 0:
                raise self.error("Lorem output exceeds the generation limit.")
            return range(size)

        def sample(spec):
            return [self.dictionary[int(draw() * len(self.dictionary))] for _ in count(spec)]

        def title(spec):
            return " ".join(word.capitalize() for word in sample(spec))

        def sentence():
            return " ".join(sample(words)).capitalize() + "."

        if kind == "sentence":
            result = sentence()
        elif kind == "title":
            result = title(words)
        else:
            items = count(opts.get("length", "3-5"))
            if kind in ("ol", "ul"):
                body = "\n".join(f"<li>{sentence()}</li>" for _ in items)
                result = f"<{kind}>\n{body}\n</{kind}>"
            elif kind == "dl":
                body = "\n".join(f"<dt>{title('1-3')}</dt>\n<dd>{sentence()}</dd>" for _ in items)
                result = f"<dl>\n{body}\n</dl>"
            else:
                result = "\n".join("<p>" + " ".join(sentence() for _ in count(sentences)) + "</p>" for _ in items)
        lorem_fragments[key] = result
        return [nodes.raw("", result, format="html")]

lorem_fragments = {}
directives.register_directive("lorem", Lorem)
`}

def cell_alignments(value):
    result = {}
    for entry in value.split(";"):
        match = re.fullmatch(r" *([1-9][0-9]*), *([1-9][0-9]*) *= *(left|center|right)/(top|middle|bottom) *", entry)
        if not match:
            raise ValueError("cell-alignments expects row,column=horizontal/vertical entries separated by semicolons")
        row, column, horizontal, vertical = match.groups()
        coordinate = (int(row), int(column))
        if coordinate in result:
            raise ValueError("Duplicate cell alignment coordinate")
        result[coordinate] = (horizontal, vertical)
    return result

class TableOptions:
    def run(self):
        result = super().run()
        for root in result:
            for table in ([root] if isinstance(root, nodes.table) else root.findall(nodes.table)):
                for key in ("column-widths", "table-width", "table-layout", "cell-borders"):
                    if key in self.options:
                        table[key] = self.options[key]
                if "cell-alignments" in self.options:
                    tgroup = next(child for child in table.children if isinstance(child, nodes.tgroup))
                    rows = [row for group in tgroup.children if isinstance(group, (nodes.thead, nodes.tbody)) for row in group.children if isinstance(row, nodes.row)]
                    occupied, origins = set(), {}
                    for row_index, row in enumerate(rows, 1):
                        column = 1
                        for cell in row.children:
                            while (row_index, column) in occupied:
                                column += 1
                            origins[(row_index, column)] = cell
                            for y in range(row_index, row_index + cell.get("morerows", 0) + 1):
                                for x in range(column, column + cell.get("morecols", 0) + 1):
                                    occupied.add((y, x))
                            column += cell.get("morecols", 0) + 1
                    for coordinate, alignment in self.options["cell-alignments"].items():
                        if coordinate not in origins:
                            raise self.error("Cell alignment must identify an existing cell's top-left origin")
                        origins[coordinate]["tp-cell-alignment"] = alignment
        return result

class TpListTable(TableOptions, ListTable):
    option_spec = {**ListTable.option_spec, **dict.fromkeys(("column-widths", "table-width", "table-layout", "cell-borders"), directives.unchanged_required), "cell-alignments": cell_alignments}

class TpGridTable(TableOptions, RSTTable):
    option_spec = {**RSTTable.option_spec, **dict.fromkeys(("column-widths", "table-width", "table-layout", "cell-borders"), directives.unchanged_required), "cell-alignments": cell_alignments}

directives.register_directive("list-table", TpListTable)
directives.register_directive("table", TpGridTable)

from docutils.parsers.rst.states import Body
if "tp_original_nested_parse" not in globals():
    tp_original_nested_parse = Body.nested_parse
def tp_nested_parse(self, block, input_offset, node, *args, **kwargs):
    if not any(str(line).lstrip().startswith((".. heading-level::", ".. heading-levels::")) for line in block):
        return tp_original_nested_parse(self, block, input_offset, node, *args, **kwargs)
    if args: args = (True, *args[1:])
    else: kwargs["match_titles"] = True
    styles, level = self.memo.title_styles, self.memo.section_level
    self.memo.title_styles, self.memo.section_level = [], 0
    try:
        return tp_original_nested_parse(self, block, input_offset, node, *args, **kwargs)
    finally:
        self.memo.title_styles, self.memo.section_level = styles, level
Body.nested_parse = tp_nested_parse

class HeadingLevel(Directive):
    required_arguments = 1
    has_content = False
    def run(self):
        if self.arguments[0] not in ("1", "2", "3", "4", "5", "6"):
            raise self.error("heading-level expects an integer from 1 to 6")
        self.state.document.settings.initial_header_level = int(self.arguments[0])
        self.state.document.settings.doctitle_xform = False
        return []

directives.register_directive("heading-level", HeadingLevel)


class HeadingLevels(Directive):
    required_arguments = 1
    final_argument_whitespace = True
    has_content = False
    def run(self):
        values = [part.strip() for part in self.arguments[0].split(",")]
        if not values or any(value not in ("1", "2", "3", "4", "5", "6") for value in values):
            raise self.error("heading-levels expects comma-separated levels from 1 to 6")
        self.state.document.settings.tp_heading_levels = [int(value) for value in values]
        self.state.document.settings.doctitle_xform = False
        return []
directives.register_directive("heading-levels", HeadingLevels)

from docutils.parsers.rst.directives.body import CodeBlock
class LiteralCode(CodeBlock):
    option_spec = {**CodeBlock.option_spec, "literal-indent": directives.nonnegative_int, "literal-lines": directives.nonnegative_int}
    def run(self):
        authored_classes = list(self.options.get("class", []))
        if "literal-indent" not in self.options:
            result = super().run()
            if getattr(self.state.document.settings, "tp_pivot", False):
                for node in result:
                    if isinstance(node, nodes.literal_block):
                        node["tp-authored-classes"] = authored_classes
            return result
        original = tp_rst_source.split("\\n")
        directive_line = original[self.lineno - 1]
        prefix = len(directive_line) - len(directive_line.lstrip(" ")) + self.options["literal-indent"]
        count = self.options.get("literal-lines", len(self.content))
        lines = original[self.content_offset:self.content_offset + count]
        if len(lines) != count or any(line.strip() and not line.startswith(" " * prefix) for line in lines):
            raise self.error("literal-indent does not match the code block indentation")
        text = "\\n".join(line[prefix:] if line.strip() else line[prefix:] for line in lines)
        language = self.arguments[0] if self.arguments else "plaintext"
        node = nodes.literal_block(text, text)
        node["tp-authored-classes"] = authored_classes
        node["classes"] = ["code", language, *self.options.get("class", [])]
        if "number-lines" in self.options:
            node["tp-number-start"] = str(self.options["number-lines"] or 1)
        return [node]
directives.register_directive("code", LiteralCode)
directives.register_directive("code-block", LiteralCode)

from docutils.parsers.rst.directives.images import Image, Figure

IMAGE_OPTIONS = ("image-angle", "image-scale", "image-trim", "image-clip", "image-fit", "image-origin", "image-transform", "image-attributes")
LIST_OPTIONS = ("list-label", "list-start", "list-itemsep", "list-topsep", "list-leftmargin", "list-resume", "list-item-labels", "list-item-markup", "list-item-html")
class ImageOptions:
    def run(self):
        result = super().run()
        for root in result:
            for image in ([root] if isinstance(root, nodes.image) else root.findall(nodes.image)):
                for key in IMAGE_OPTIONS:
                    if key in self.options: image[key] = self.options[key]
        return result
class TpImage(ImageOptions, Image):
    option_spec = {**Image.option_spec, **dict.fromkeys(IMAGE_OPTIONS, directives.unchanged_required)}
class TpFigure(ImageOptions, Figure):
    option_spec = {**Figure.option_spec, **dict.fromkeys(IMAGE_OPTIONS, directives.unchanged_required), "figure-layout": directives.unchanged_required}
    def run(self):
        if "figure-layout" not in self.options: return super().run()
        from urllib.parse import unquote
        parts = self.options.pop("figure-layout").split(";")
        match = re.fullmatch(r"([0-9]+):([0-9]+):(inline|blocks)", parts[0])
        if not match: raise self.error("Invalid figure-layout")
        layout = {"index": int(match[1]), "count": int(match[2]), "inline": match[3] == "inline", "attributes": {}, "caption": {}}
        for part in parts[1:]:
            option = re.fullmatch(r"(figure|caption)\\.([^=]+)=(.*)", part)
            if not option or not ATTRIBUTE_NAME.fullmatch(option[2]): raise self.error("Invalid figure-layout attribute")
            layout["attributes" if option[1] == "figure" else "caption"][option[2]] = unquote(option[3])
        images = Image.run(self)
        if len(images) != 1 or not isinstance(images[0], nodes.image): return images
        image = images[0]
        for key in IMAGE_OPTIONS:
            if key in self.options: image[key] = self.options[key]
        figure = nodes.figure()
        figure += image
        self.state.nested_parse(self.content, self.content_offset, figure)
        index, count = layout["index"], layout["count"]
        if not isinstance(index, int) or not isinstance(count, int) or index < 0 or count < 0 or index + count > len(figure):
            raise self.error("Invalid figure caption range")
        if count:
            caption = nodes.caption()
            selected = figure.children[index:index+count]
            if layout.get("inline") and len(selected) == 1 and isinstance(selected[0], nodes.paragraph):
                selected = selected[0].children
            caption.extend(selected)
            caption["tp-native-attributes"] = layout.get("caption", {})
            figure[index:index+count] = [caption]
        figure["tp-native-attributes"] = layout.get("attributes", {})
        if layout.get("attributes", {}).get("id"): figure["ids"] = [layout["attributes"]["id"]]
        return [figure]
class ListOptions(Directive):
    has_content = True
    option_spec = dict.fromkeys(LIST_OPTIONS, directives.unchanged)
    def run(self):
        container = nodes.container()
        self.state.nested_parse(self.content, self.content_offset, container)
        if len(container.children) != 1 or not isinstance(container[0], (nodes.bullet_list, nodes.enumerated_list)):
            raise self.error("list-options expects exactly one native list")
        for key, value in self.options.items(): container[0][key] = value
        if "list-item-markup" in self.options:
            from urllib.parse import unquote
            labels = []
            for entry in self.options["list-item-markup"].split(";"):
                index, source = entry.strip().split("=", 1)
                if not index.isdigit() or int(index) < 1: raise self.error("Invalid list-item-markup")
                children, messages = self.state.inline_text(unquote(source), self.lineno)
                inline = nodes.inline()
                inline.extend(children)
                labels.append((index, inline))
            container[0]["tp-rich-labels"] = labels
            del container[0]["list-item-markup"]
        return container.children

directives.register_directive("image", TpImage)
directives.register_directive("figure", TpFigure)
from docutils.parsers.rst.directives.body import Container
class TpContainer(Container):
    option_spec = {**Container.option_spec, "figure-layout": directives.unchanged_required}
    def run(self):
        if "figure-layout" not in self.options: return super().run()
        layout = self.options.pop("figure-layout")
        container = nodes.container()
        self.state.nested_parse(self.content, self.content_offset, container, match_titles=True)
        return [nodes.raw("", '<tp-native-figure figure-layout="' + html.escape(layout, quote=True) + '">', format="html"), *container.children, nodes.raw("", "</tp-native-figure>", format="html")]
directives.register_directive("container", TpContainer)

directives.register_directive("list-options", ListOptions)


class Media(Directive):
    required_arguments = 1
    has_content = True
    option_spec = dict.fromkeys(("src", "controls", "autoplay", "loop", "muted", "preload", "poster", "aria-label", "width", "height", "id", "sources", "tracks", "fallback-inline", "children-order", "fallback-unwrap", "tp-attributes"), directives.unchanged)
    def run(self):
        if self.arguments[0] not in ("audio", "video"):
            raise self.error("media expects audio or video")
        attrs = {"media": self.arguments[0], **self.options}
        text = "".join(' ' + key + '="' + html.escape(str(value), quote=True) + '"' for key, value in attrs.items())
        container = nodes.container()
        self.state.nested_parse(self.content, self.content_offset, container)
        return [nodes.raw("", "<tp-native-media" + text + ">", format="html"), *container.children, nodes.raw("", "</tp-native-media>", format="html")]
directives.register_directive("media", Media)

source = tp_rst_source
settings = json.loads(tp_rst_settings)
component_names = json.loads(tp_rst_component_names)
component_role_names = json.loads(tp_rst_component_role_names)

# Keep native Docutils semantics (including MathML overrides) for LaTeX.
roles.register_local_role("latexmath", roles.math_role)
directives.register_directive("latexmath", MathBlock)


def asciimath_node(rawtext, text, display, options):
    tag = "div" if display else "span"
    options = dict(options)
    if "class" in options:
        options["classes"] = options.pop("class")
    attributes = serialize_attributes({
        **options,
        "data-mathjax-asciimath": text,
        "data-mathjax-display": str(display).lower(),
    })
    return nodes.raw(rawtext, f"<{tag}{attributes}></{tag}>", format="html")


def asciimath_role(name, rawtext, text, lineno, inliner, options=None, content=None):
    return [asciimath_node(rawtext, utils.unescape(text, restore_backslashes=True), False, options or {})], []


asciimath_role.options = {"class": directives.class_option}
roles.register_local_role("asciimath", asciimath_role)


class AsciiMathDirective(Directive):
    has_content = True
    optional_arguments = 1
    final_argument_whitespace = True
    option_spec = {"class": directives.class_option}

    def run(self):
        if not self.arguments:
            self.assert_has_content()
        text = "\\n".join(self.arguments + list(self.content))
        return [asciimath_node(self.block_text, text, True, self.options)]


directives.register_directive("asciimath", AsciiMathDirective)

VOID_ELEMENTS = {
    "area", "base", "br", "col", "embed", "hr", "img", "input", "link",
    "meta", "param", "source", "track", "wbr",
}
RAW_TEXT_ELEMENTS = {"script", "style", "textarea", "template"}
ATTRIBUTE_NAME = re.compile(r"^[A-Za-z_:][A-Za-z0-9_.:-]*$")


def option_value(argument):
    return True if argument is None else argument


class AnyOptionSpec(dict):
    def __bool__(self):
        return True

    def __contains__(self, key):
        return True

    def __getitem__(self, key):
        return option_value


def serialize_attributes(options):
    attributes = []
    for name, value in options.items():
        if name == "classes":
            name = "class"
            value = " ".join(value) if isinstance(value, (list, tuple)) else str(value)
        if not ATTRIBUTE_NAME.fullmatch(name):
            continue
        escaped_name = html.escape(name, quote=True)
        if value is True:
            attributes.append(escaped_name)
        else:
            escaped_value = html.escape(str(value), quote=True)
            attributes.append(f'{escaped_name}="{escaped_value}"')
    return " " + " ".join(attributes) if attributes else ""


# Metadata applies to the next native block, without replacing its structure.
from docutils.transforms import Transform, universal
from docutils.readers.standalone import Reader

class NativeAttributesTransform(Transform):
    default_priority = 215
    def apply(self):
        pending = self.startnode
        parent = pending.parent
        index = parent.index(pending)
        target = next((node for node in parent.children[index + 1:] if isinstance(node, nodes.Element) and not isinstance(node, (nodes.comment, nodes.target, nodes.pending))), None)
        # A directive immediately before a sibling heading belongs to the section
        # being closed in Docutils' tree. Continue in document order across sections.
        scope = parent
        while target is None and isinstance(scope, nodes.section):
            previous = scope
            scope = scope.parent
            if scope is None: break
            offset = scope.index(previous)
            target = next((node for node in scope.children[offset + 1:] if isinstance(node, nodes.Element) and not isinstance(node, (nodes.comment, nodes.target, nodes.pending))), None)
        if target is None:
            raise ValueError("attributes requires a following native block")
        if isinstance(target, nodes.section):
            if "id" in pending.details:
                previous_ids = list(target.get("ids", []))
                for identifier in previous_ids: self.document.ids.pop(identifier, None)
                for name, identifier in list(self.document.nameids.items()):
                    if identifier in previous_ids: self.document.nameids[name] = pending.details["id"]
                target["ids"] = []
            target = target[0]
        target["tp-native-attributes"] = dict(pending.details)
        if "id" in pending.details:
            identifier = pending.details["id"]
            if not isinstance(identifier, str) or not identifier:
                raise ValueError("attributes id requires a nonempty identifier")
            if identifier in self.document.ids and self.document.ids[identifier] is not target:
                raise ValueError("Duplicate attributes id: " + identifier)
            target["ids"] = [identifier]
            self.document.ids[identifier] = target
            self.document.nameids[nodes.fully_normalize_name(identifier)] = identifier
        parent.remove(pending)

class NativeAttributes(Directive):
    has_content = False
    option_spec = AnyOptionSpec()
    def run(self):
        pending = nodes.pending(NativeAttributesTransform, dict(self.options))
        self.state.document.note_pending(pending)
        return [pending]

directives.register_directive("attributes", NativeAttributes)

def native_inline_role(name, rawtext, text, lineno, inliner, options=None, content=None):
    values = dict(options or {})
    classes = values.pop("classes", [])
    if classes is True: classes = []
    if isinstance(classes, str): classes = classes.split()
    node = nodes.inline(rawtext, classes=classes)
    from docutils.parsers.rst.states import Inliner
    nested = Inliner()
    nested.init_customizations(inliner.document.settings)
    memo = SimpleNamespace(document=inliner.document, reporter=inliner.reporter, language=inliner.language)
    children, messages = nested.parse(text.replace(chr(0) + chr(92), chr(92)).replace(chr(0) + chr(96), chr(96)), lineno, memo, node)
    empty = values.pop("tp-empty", "false") == "true"
    if not empty: node.extend(children)
    node["tp-native-attributes"] = values
    return [node], messages
native_inline_role.options = AnyOptionSpec()
roles.generic_custom_role = native_inline_role

# Keep reference names distinct until Docutils has resolved them. HTML IDs are
# restored by ExactTargets before reference resolution, not inferred from casing.
if "tp_original_note_target" not in globals():
    tp_original_note_target = nodes.document.note_explicit_target
tp_exact_names = {}
def exact_note_target(document, target, *args, **kwargs):
    raw = target.rawsource or ""
    match = re.match(r"^\\.\\. _(?:\`([^\`]+)\`|([^:]+)):\\s*$", raw.strip())
    if match and not target.get("refuri") and not target.get("refname"):
        exact = match.group(1) or match.group(2)
        if re.fullmatch(r"[A-Za-z_][A-Za-z0-9_.-]*", exact):
            internal = tp_exact_names.setdefault(exact, "tp-exact-target-" + str(len(tp_exact_names)))
            target["names"] = [internal]
    return tp_original_note_target(document, target, *args, **kwargs)
nodes.document.note_explicit_target = exact_note_target

class ExactTargets(Transform):
    default_priority = 249
    def apply(self):
        for reference in self.document.findall(nodes.reference):
            if "refname" not in reference: continue
            raw = reference.rawsource.rstrip("_").strip("\`")
            nested = re.search(r"<([^<>]+)_>$", raw)
            exact = nested.group(1) if nested else raw
            candidates = [name for name in tp_exact_names if nodes.fully_normalize_name(name) == reference["refname"]]
            if exact not in tp_exact_names:
                if len(candidates) == 1: exact = candidates[0]
                elif len(candidates) > 1: raise ValueError("Ambiguous target reference: " + raw)
            if exact in tp_exact_names:
                reference["refname"] = tp_exact_names[exact]
                self.document.note_refname(reference)
        for target in self.document.findall(nodes.target):
            raw = target.rawsource or ""
            if not raw and target.line:
                raw = tp_rst_source.splitlines()[target.line - 1].strip()
            match = re.match(r"^\\.\\. _(?:\`([^\`]+)\`|([^:]+)):\\s*$", raw.strip())
            if not match or target.get("refuri") or target.get("refname"): continue
            exact = match.group(1) or match.group(2)
            if not re.fullmatch(r"[A-Za-z_][A-Za-z0-9_.-]*", exact): continue
            siblings = target.parent.children
            following = next((item for item in siblings[siblings.index(target) + 1:] if not isinstance(item, (nodes.target, nodes.comment, nodes.pending))), None)
            if isinstance(following, nodes.section):
                for identifier in following.get("ids", []):
                    self.document.ids.pop(identifier, None)
                following["ids"] = []
            previous = list(target.get("ids", []))
            existing = self.document.ids.get(exact)
            if existing is not None and existing is not target:
                if isinstance(existing, nodes.section) and nodes.fully_normalize_name(exact) in existing.get("names", []) and not existing.get("tp-native-attributes"):
                    existing["ids"] = [value for value in existing.get("ids", []) if value != exact]
                    self.document.ids.pop(exact, None)
                else:
                    raise ValueError("Duplicate exact target: " + exact)
            for identifier in previous:
                self.document.ids.pop(identifier, None)
            target["ids"] = [exact]
            self.document.ids[exact] = target
            for name, identifier in list(self.document.nameids.items()):
                if identifier in previous: self.document.nameids[name] = exact

# A heading with an exact authored ID owns the target instead of its section.
# Docutils Contents still expects section IDs while building its references.
from docutils.transforms import parts
if not hasattr(parts.Contents, "tp_original_build_contents"):
    parts.Contents.tp_original_build_contents = parts.Contents.build_contents
    def build_contents_with_heading_ids(self, node, *args, **kwargs):
        patched = []
        for section in node.findall(nodes.section):
            if not section.get("ids") and len(section) and isinstance(section[0], nodes.title) and section[0].get("ids"):
                patched.append(section)
                section["ids"] = list(section[0]["ids"])
        try:
            return self.tp_original_build_contents(node, *args, **kwargs)
        finally:
            for section in patched: section["ids"] = []
    parts.Contents.build_contents = build_contents_with_heading_ids

class FragmentReader(Reader):
    def get_transforms(self):
        # A rendered fragment can begin/end with a native transition.
        return [transform for transform in super().get_transforms() if transform.__name__ != "Transitions"] + [ExactTargets]

class WebComponentDirective(Directive):
    has_content = True
    optional_arguments = 0
    final_argument_whitespace = False
    option_spec = AnyOptionSpec()

    def run(self):
        tag_name = self.name.lower()
        # Explicit alias leaves the native Docutils table directive untouched.
        if tag_name in {"html-table", "html-figure", "html-header", "html-footer"}:
            tag_name = tag_name[5:]
        suffix = serialize_attributes(self.options)
        opening = nodes.raw("", f"<{tag_name}{suffix}>", format="html")

        if tag_name in VOID_ELEMENTS:
            return [opening]

        if tag_name in RAW_TEXT_ELEMENTS:
            source_text = "\\n".join(self.content)
            content = nodes.raw("", source_text, format="html")
            closing = nodes.raw("", f"</{tag_name}>", format="html")
            return [opening, content, closing]

        content = nodes.container()
        self.state.nested_parse(self.content, self.content_offset, content)
        closing = nodes.raw("", f"</{tag_name}>", format="html")
        if tag_name in {"p", "h1", "h2", "h3", "h4", "h5", "h6"}:
            children = [item for child in content.children for item in (child.children if isinstance(child, nodes.paragraph) else [child])]
            return [opening, *children, closing]
        return [opening, *content.children, closing]


for component_name in component_names:
    if component_name not in ("attributes", "heading-level", "heading-levels", "list-options", "media", "code", "code-block"):
        directives.register_directive(component_name, WebComponentDirective)


class RstViewerDirective(Directive):
    has_content = True
    option_spec = {
        "allow-script": directives.flag,
        "data-tp-source": directives.unchanged,
        "label": directives.unchanged,
        "layout": directives.unchanged,
    }

    def run(self):
        layout = self.options.get("layout", "both")
        if layout not in {"both", "source", "output"}:
            layout = "both"
        allow_script = "allow-script" in self.options
        source_context = self.options.get("data-tp-source", "")
        label = self.options.get("label", "")
        source_text = "\\n".join(self.content)
        source_attribute = (
            ' data-tp-source="' + html.escape(source_context, quote=True) + '"'
            if source_context else ""
        )

        output = (
            '<div class="tp-rstviewer"'
            + ' data-rstviewer-layout="' + layout + '"'
            + ' data-rstviewer-allow-script="' + str(allow_script).lower() + '"'
            + ' data-rstviewer-label="' + html.escape(label, quote=True) + '"'
            + source_attribute
            + '>'
            + '<template class="tp-rstviewer-source">'
            + html.escape(source_text)
            + '</template>'
            + '<div class="tp-rstviewer-toolbar">'
            + '<label><select class="tp-rstviewer-layout" aria-label="Layout">'
            + '<option value="both"' + (' selected' if layout == 'both' else '') + '>Both</option>'
            + '<option value="source"' + (' selected' if layout == 'source' else '') + '>Source only</option>'
            + '<option value="output"' + (' selected' if layout == 'output' else '') + '>Output only</option>'
            + '</select></label>'
            + '<label><select class="tp-rstviewer-mode" aria-label="Output mode">'
            + '<option value="render">Rendered HTML</option>'
            + '<option value="html">HTML code</option>'
            + '</select></label></div>'
            + '<div class="tp-rstviewer-start">'
            + '<div class="tp-rstviewer-start-controls"></div>'
            + '<div class="tp-rstviewer-source-output"></div></div>'
            + '<div class="tp-rstviewer-end">'
            + '<div class="tp-rstviewer-output"></div></div></div>'
        )
        return [nodes.raw("", output, format="html")]


directives.register_directive("rstviewer", RstViewerDirective)


def create_web_component_role(tag_name):
    # Explicit aliases preserve native Docutils roles while allowing HTML attributes.
    if tag_name in {"html-strong", "html-code", "html-sub", "html-sup"}:
        tag_name = tag_name[5:]
    def web_component_role(
        name,
        rawtext,
        text,
        lineno,
        inliner,
        options=None,
        content=None,
    ):
        if tag_name in {"strong", "b", "em", "i"}:
            # Parse nested inline content instead of exposing role markup as text.
            node, messages = native_inline_role(name, rawtext, text, lineno, inliner, options, content)
            original = node[0]
            result = (nodes.strong if tag_name in {"strong", "b"} else nodes.emphasis)(rawtext)
            result.attributes.update(original.attributes)
            result.extend(original.children)
            return [result], messages
        values = dict(options or {})
        if values.pop("tp-empty", "false") == "true": text = ""
        attributes = serialize_attributes(values)
        if tag_name in VOID_ELEMENTS:
            output = f"<{tag_name}{attributes}>"
        else:
            escaped_text = html.escape(text)
            output = f"<{tag_name}{attributes}>{escaped_text}</{tag_name}>"
        return [nodes.raw(rawtext, output, format="html")], []

    web_component_role.options = AnyOptionSpec()
    return web_component_role


for component_role_name in component_role_names:
    roles.register_local_role(
        component_role_name,
        create_web_component_role(component_role_name),
    )


def node_to_data(node):
    if isinstance(node, nodes.Text):
        return {"type": node.__class__.__name__, "source": str(node)}
    data = {
        "type": node.__class__.__name__,
        "attributes": dict(node.attributes),
    }
    children = [node_to_data(child) for child in node.children]
    if children:
        data["children"] = children
    if not children and node.astext():
        data["source"] = node.astext()
    return data


class FragmentHTMLTranslator(HTMLTranslator):
    def starttag(self, node, tagname, suffix="\\n", empty=False, **attributes):
        native = node.get("tp-native-attributes", {})
        if native:
            if native.get("id"): node["ids"] = [str(native["id"])]
            attributes.update({key: ("" if value is True else value) for key, value in native.items() if key != "id" and ATTRIBUTE_NAME.fullmatch(key)})
        if getattr(self.settings, "tp_pivot", False):
            authored = list(node.get("tp-authored-classes", node.get("classes", [])))
            provenance = {key: ("" if value is True else value) for key, value in native.items()}
            if authored: provenance["class"] = " ".join(authored)
            if provenance: attributes["data-tp-pivot-authored"] = json.dumps(provenance)
        return super().starttag(node, tagname, suffix, empty, **attributes)

    def visit_raw(self, node):
        if not getattr(self.settings, "tp_pivot", False) or "html" not in node.get("format", ""):
            return super().visit_raw(node)
        from html.parser import HTMLParser
        text = node.astext()
        offsets = [0]
        for line in text.splitlines(keepends=True):
            offsets.append(offsets[-1] + len(line))
        class RawMarkers(HTMLParser):
            def __init__(self):
                super().__init__(convert_charrefs=False)
                self.positions = []
            def handle_starttag(self, tag, attrs):
                line, column = self.getpos()
                raw = self.get_starttag_text()
                position = offsets[line - 1] + column + len(raw) - (2 if raw.endswith("/>") else 1)
                self.positions.append(position)
        parser = RawMarkers()
        parser.feed(text)
        for position in reversed(parser.positions):
            text = text[:position] + " data-tp-pivot-authored=" + chr(39) + json.dumps({"*": "true"}) + chr(39) + text[position:]
        self.body.append(text)
        raise nodes.SkipNode

    def visit_figure(self, node):
        self.body.append(self.starttag(node, "figure"))
    def depart_figure(self, node):
        self.body.append("</figure>\\n")
    def visit_caption(self, node):
        self.body.append(self.starttag(node, "figcaption", ""))
    def depart_caption(self, node):
        self.body.append("</figcaption>\\n")

    def visit_literal(self, node):
        self.body.append(self.starttag(node, "code", "") + self.encode(node.astext()) + "</code>")
        raise nodes.SkipNode

    def visit_title(self, node):
        levels = getattr(self.document.settings, "tp_heading_levels", [])
        if not levels or not isinstance(node.parent, nodes.section):
            return super().visit_title(node)
        index = getattr(self, "tp_title_index", 0)
        if index >= len(levels):
            raise ValueError("Not enough heading-levels entries")
        self.tp_title_index = index + 1
        saved = self.initial_header_level
        self.initial_header_level = levels[index] - self.section_level + 1
        try:
            return super().visit_title(node)
        finally:
            self.initial_header_level = saved

    def visit_image(self, node):
        offset = len(self.body)
        super().visit_image(node)
        self.add_options(offset, "img", node, IMAGE_OPTIONS)
    def visit_bullet_list(self, node):
        offset = len(self.body)
        super().visit_bullet_list(node)
        self.add_options(offset, "ul", node, LIST_OPTIONS)
    def visit_enumerated_list(self, node):
        offset = len(self.body)
        super().visit_enumerated_list(node)
        self.add_options(offset, "ol", node, LIST_OPTIONS)
    def add_options(self, offset, tag, node, keys):
        if "tp-rich-labels" in node:
            from urllib.parse import quote
            labels = []
            for index, label in node["tp-rich-labels"]:
                begin = len(self.body)
                label.walkabout(self)
                rendered = "".join(self.body[begin:])
                del self.body[begin:]
                labels.append(index + "=" + quote(rendered, safe=""))
            node["list-item-html"] = ";".join(labels)
        attributes = "".join(' ' + key + '="' + html.escape(str(node[key]), quote=True) + '"' for key in keys if key in node)
        for index in range(offset, len(self.body)):
            self.body[index] = self.body[index].replace("<" + tag, "<" + tag + attributes, 1)

    def visit_entry(self, node):
        offset = len(self.body)
        super().visit_entry(node)
        if "tp-cell-alignment" in node:
            horizontal, vertical = node["tp-cell-alignment"]
            for index in range(offset, len(self.body)):
                self.body[index] = re.sub(r"<(td|th)(?=[ >])", lambda match: match.group(0) + ' style="text-align:' + horizontal + ';vertical-align:' + vertical + '"', self.body[index], count=1)

    def visit_table(self, node):
        offset = len(self.body)
        super().visit_table(node)
        attributes = "".join(' data-tp-' + key + '="' + html.escape(node[key], quote=True) + '"' for key in ("column-widths", "table-width", "table-layout", "cell-borders") if key in node)
        if attributes:
            for index in range(offset, len(self.body)):
                self.body[index] = self.body[index].replace("<table", "<table" + attributes, 1)

    def visit_literal_block(self, node):
        numbers = [item for item in node.findall(nodes.inline) if "ln" in item.get("classes", [])]
        if not numbers and "tp-number-start" not in node:
            return super().visit_literal_block(node)
        start = node.get("tp-number-start") or numbers[0].astext().strip()
        literal = node.deepcopy()
        for item in list(literal.findall(nodes.inline)):
            if "ln" in item.get("classes", []):
                item.parent.remove(item)
        language = next((value for value in node.get("classes", []) if value not in ("code", "tp-dark", "tp-light")), "plaintext")
        theme = next((value for value in node.get("classes", []) if value in ("tp-dark", "tp-light")), "")
        self.body.append('<tp-code-editor' + (' class="' + theme + '"' if theme else '') + ' readonly line-numbers line-number-start="' + html.escape(start, quote=True)
                         + '" language="' + html.escape(language, quote=True)
                         + '" value="' + html.escape(literal.astext(), quote=True) + '"></tp-code-editor>')
        raise nodes.SkipNode

    def depart_document(self, node):
        super().depart_document(node)
        # Omit only the document wrapper appended by Docutils. Keep titles,
        # document information, decorations, and any author-provided main tag.
        self.html_body = (
            [f'<span id="{html.escape(identifier, quote=True)}"></span>' for identifier in node.get("ids", [])]
            + self.body_prefix[1:-1] + self.body_pre_docinfo + self.docinfo
            + self.body + self.body_suffix[1:-1]
        )


fragment_writer = Writer()
fragment_writer.translator_class = FragmentHTMLTranslator
document = publish_doctree(source=source, reader=FragmentReader(), settings_overrides=settings)
html_output = publish_parts(
    source=source,
    writer=fragment_writer,
    reader=FragmentReader(),
    settings_overrides={**settings, "output_encoding": "unicode"},
)["html_body"]

doctest_result = None
if tp_rst_doctest:
    doctest_globals = {}
    block_results = []
    for index, block in enumerate(document.findall(nodes.doctest_block)):
        output = StringIO()
        test = doctest.DocTestParser().get_doctest(
            block.astext(), doctest_globals, f"block-{index + 1}", "<restructuredtext>", 0
        )
        runner = doctest.DocTestRunner(verbose=False)
        result = runner.run(test, out=output.write, clear_globs=False)
        block_results.append({
            "index": index,
            "attempted": result.attempted,
            "passed": result.attempted - result.failed,
            "failed": result.failed,
            "output": output.getvalue(),
        })

    attempted = sum(block["attempted"] for block in block_results)
    failed = sum(block["failed"] for block in block_results)
    doctest_result = {
        "attempted": attempted,
        "passed": attempted - failed,
        "failed": failed,
        "blocks": block_results,
    }

result_data = {
    "html": html_output,
    "ast": node_to_data(document),
}
if doctest_result is not None:
    result_data["doctest"] = doctest_result

tp_rst_result = json.dumps(result_data, default=str)
`,w=[`chapter`,`section`,`subsection`,`subsubsection`,`paragraph`,`subparagraph`],T=(e,t=1)=>Number.isSafeInteger(Number(e))&&Number(e)>0?Number(e):t;function E(e){let t=Object.create(null);if(e===void 0)return t;if(!e||typeof e!=`object`||Array.isArray(e))throw TypeError(`Numbering must be a mapping of series names to rules`);for(let[n,r]of Object.entries(e)){if(!/^[a-z][a-z0-9-]*$/.test(n)||Object.hasOwn(Object.prototype,n))throw TypeError(`Invalid numbering series: ${n}`);if(!r||typeof r!=`object`||Array.isArray(r))throw TypeError(`Expected a numbering rule for ${n}`);if(r.selector!==void 0&&(typeof r.selector!=`string`||!r.selector.trim()||n===`section`||n===`equation`))throw TypeError(`Invalid object selector for ${n}`);t[n]={...r,enabled:r.enabled??!0}}return t}function D(e,t,n){let r=t,i=(e,t=1)=>Number.isSafeInteger(Number(e))&&Number(e)>0?Number(e):t;if(!r){let t=e.querySelector(`template[data-tp-numbering]`);if(t)try{r=JSON.parse(t.content.textContent||`{}`)}catch{return}}if(!r||!Object.values(r??{}).some(e=>e?.enabled))return;for(let t of e.querySelectorAll(`[data-tp-numbering-attribute]`)){let e=t.getAttribute(`data-tp-numbering-attribute`);(e===`number`||e===`label`)&&t.removeAttribute(e),t.removeAttribute(`data-tp-numbering-attribute`)}for(let t of e.querySelectorAll(`[data-tp-numbering-title]`))t.removeAttribute(`data-tp-numbering-title`);for(let t of e.querySelectorAll(`[data-tp-numbering-generated],template[data-tp-numbering]`))t.remove();let a=e.ownerDocument||document,o=a.createElement(`template`);o.setAttribute(`data-tp-numbering`,``),o.content.textContent=JSON.stringify(r),e.prepend(o);let s=r.section,c=Number(s?.maxLevel),l=Math.min(6,Math.max(1,Number.isInteger(c)?c:6)),u=Array.isArray(s?.start)?s?.start:[i(s?.start)],d=u.length>0&&u.length<=l&&u.every(e=>Number.isSafeInteger(e)&&e>0)?u:[1],f=n?.levels?.slice()??Array.from({length:6},(e,t)=>i(d[t],0)-+(t===d.length-1)),p=`h1,h2,h3,h4,h5,h6`,m=`[data-mathjax-display="true"], div.math, math[display="block"], tp-math[displaystyle]`,h=n?.appendices??0,g=n?.appendixLabel??``,_=0,v=``,y=e=>{let t=``;for(;e>0;)e--,t=String.fromCharCode(65+e%26)+t,e=Math.floor(e/26);return t},b=n?.scopes?.slice()??[],x=new Map(Object.entries(n?.next??{})),S=(e,t,n)=>{let r=t.within??1,a=r&&b.slice(0,r).filter(Boolean).at(-1),o=i(n.getAttribute(`data-number`),x.get(e)??i(t.start));return x.set(e,o+1),(t.prefix??``)+(a?`${a}.`:``)+o},C=new Map,w=new Map;for(let[t,n]of Object.entries(r))if(n?.enabled&&n.selector)for(let r of e.querySelectorAll(n.selector))w.has(r)||w.set(r,t);let T=w.size?`*`:[p,m,`figure,table,[data-numbering]`].join(`,`);for(let t of e.querySelectorAll(T)){if(t.closest(`[data-tp-numbering-generated]`))continue;if(t.matches(p)&&!t.classList.contains(`unnumbered`)){let e=Number(t.localName[1]),n=t.hasAttribute(`data-appendix`);e===1?(g=n?y(++h):``,_=0,v=``):e===2&&(v=n?y(++_):``,v&&v===g&&(v=y(++_))),(e!==2||!v)&&(f[e-1]=(f[e-1]||0)+1),f.fill(0,e);let i=v?[v,...f.slice(2,e)]:[g||f[0],...f.slice(1,e)],o=(s?.prefix||``)+i.filter(Boolean).join(`.`);b.length=e,b[e-1]=o;for(let[t,n]of Object.entries(r)){let r=n?.within??1;r&&e<=r&&x.delete(t)}if(s?.enabled&&e<=l+ +!!v){let e=a.createElement(`span`);e.setAttribute(`data-section-number`,``),e.setAttribute(`data-tp-numbering-generated`,`section`),e.textContent=`${o} `,t.prepend(e)}}let e=r.equation;if(e?.enabled&&t.matches(m)){let n=t;if(n.closest(`pre, code, tp-equanum, .unnumbered`)||n.parentElement?.closest(m))continue;let r=n.getAttribute(`data-mathjax-tex`)??n.getAttribute(`value`)??n.textContent??``;if(/\\tag\*?\s*\{/.test(r))continue;let i=S(`equation`,e,n),o=a.createElement(`span`);o.setAttribute(`data-object-number`,`equation`),o.setAttribute(`data-tp-numbering-generated`,`equation`),o.textContent=`${e.label?`${e.label} `:``}(${i})`,n.after(o);continue}let n=t.getAttribute(`data-numbering`),i=n&&(Object.hasOwn(r,n)||[`section`,`equation`,`exercise`,`example`,`figure`,`table`,`code`].includes(n))?n:w.get(t);if(!i){if(!t.matches(`figure,table`))continue;i=t.localName===`table`?`table`:t.querySelector(`:scope > pre`)?`code`:`figure`}if(i===`section`||i===`equation`)continue;let o=r[i];if(!o?.enabled)continue;let c=![`figure`,`table`,`code`].includes(i),u=t.querySelector(`:scope > [data-numbering-caption],:scope > caption,:scope > figcaption`)??(c||w.has(t)?t:null);if(!u||t.classList.contains(`unnumbered`)||u.classList.contains(`unnumbered`))continue;let d=c&&t.localName.endsWith(`-question`),T=S(i,o,t);if(t.matches(`tp-equanum, tp-biblio`)){let e=t.localName===`tp-equanum`,n=e?`number`:`label`;t.hasAttribute(n)||(t.setAttribute(n,e?T:`[${T}]`),t.setAttribute(`data-tp-numbering-attribute`,n));continue}let E=o.label??i[0].toUpperCase()+i.slice(1);t.id&&C.set(t.id,{number:T,label:E});let D=a.createElement(`span`);if(D.setAttribute(`data-object-number`,i),D.setAttribute(`data-tp-numbering-generated`,i),D.textContent=`${(E?`${E} `:``)+T}. `,c&&t.setAttribute(`data-tp-numbering-title`,D.textContent.trim().replace(/\.$/,``)),d){let e=D.textContent.trim().replace(/\.$/,``);t.setAttribute(`data-tp-numbering-title`,e),t.querySelector(`[data-tp-question-title]`)?.replaceChildren(a.createTextNode(e));continue}if(u===t&&(t.localName.includes(`-`)||t.matches(`img, input, video, audio, canvas`))){t.before(D);continue}let O=u.firstElementChild;O?.localName===`p`&&![...u.childNodes].some(e=>e.nodeType===3&&e.textContent?.trim())?O.prepend(D):u.prepend(D),c&&u!==t&&t.setAttribute(`data-tp-numbering-title`,u.textContent?.trim()??``)}for(let t of e.querySelectorAll(`[data-numbering-ref]`)){let e=C.get(t.getAttribute(`data-numbering-ref`)??``);if(e===void 0)continue;let n=a.createElement(`span`);n.setAttribute(`data-tp-numbering-generated`,`reference`),n.textContent=t.textContent?.trim()?` ${e.number}`:`${e.label?`${e.label} `:``}${e.number}`,t.append(n)}n&&(n.appendices=h,n.appendixLabel=g,n.levels=f,n.scopes=b,n.next=Object.fromEntries(x))}function O(e,t){if(!Object.values(t??{}).some(e=>e?.enabled)&&!e.includes(`data-tp-numbering`))return e;let n=document.createElement(`template`);return n.innerHTML=e,D(n.content,t),n.innerHTML}var k=e=>{try{return JSON.parse(e)}catch{return e}};function ee(e,t){let n=e,r=[],i=t===`latex`?/\\begin\{(lstlisting|verbatim|Verbatim)\}[\s\S]*?\\end\{\1\}/g:t===`asciidoc`?/^(----+|\.\.\.\.+|\+\+\+\++)[^\n]*\n[\s\S]*?^\1[ \t]*$/gm:/(?!)/g;n=n.replace(i,e=>`TPNUMBERINGLITERAL${r.push(e)-1}END`);let a={asciidoc:/^:tp-numbering:[ \t]*(.+)$/gm,restructuredtext:/^\.\. tp-numbering::[ \t]*(.+)$/gm,latex:/^%[ \t]*tp-numbering:[ \t]*(.+)$/gm}[t],o=Object.create(null);a&&(n=n.replace(a,(e,t)=>(Object.assign(o,E(JSON.parse(t))),``))),t===`latex`&&(n=n.replace(/(?<!\\)%[^\n]*/g,e=>`TPNUMBERINGLITERAL${r.push(e)-1}END`));let s;if(t===`asciidoc`&&(n=n.replace(/^:(sectnums|sectnumlevels|sectnum-start|listing-caption|(?:figure|table|code|exercise|example)-(?:numbering|start|caption|prefix)):[ \t]*(.*)$/gm,(e,t,n)=>{if(t===`listing-caption`)o.code??={enabled:!0},o.code.label=k(n);else if(t.startsWith(`sect`)){o.section??={enabled:!0};let e=o.section;t===`sectnumlevels`&&(e.maxLevel=T(n,6)),t===`sectnum-start`&&(e.start=n.split(`.`).map(Number))}else{let[e,r]=t.split(`-`);o[e]??={enabled:!0};let i=o[e];r===`start`&&(i.start=T(n)),r===`caption`&&(i.label=k(n)),r===`prefix`&&(i.prefix=k(n))}return``})),t===`restructuredtext`&&(n=n.replace(/^\.\. (sectnum|figure-numbering|table-numbering|code-numbering|equation-numbering|exercise-numbering|example-numbering)::[^\n]*(?:\n|$)((?:[ \t]+[^\n]*\n|[ \t]*\n)*)/gm,(e,t,n)=>{let r=t===`sectnum`?`section`:t.split(`-`)[0],i={enabled:!0};o[r]=i;for(let e of n.matchAll(/^\s+:(depth|start-at|start|label|prefix):[ \t]*(.*)$/gm)){let t=e[1],n=e[2];t===`depth`&&(i.maxLevel=T(n,6)),t===`start-at`&&(i.start=n.split(`.`).map(Number)),t===`start`&&(i.start=T(n)),t===`label`&&(i.label=k(n)),t===`prefix`&&(i.prefix=k(n))}return``})),t===`latex`){n=n.replace(/\\newcounter\{(exercise|example)\}/g,``).replace(/\\newcommand\{\\(?:exercise|example)name\}\{[^{}]*\}/g,``);let e=new Map,t=/\\setcounter\{secnumdepth\}/.test(n);if(n=n.replace(/\\setcounter\{(secnumdepth|chapter|section|subsection|subsubsection|paragraph|subparagraph|figure|table|lstlisting|exercise|example)\}\{(-?\d+)\}/g,(n,r,i)=>w.includes(r)&&!t?n:(e.set(r,Number(i)),``)),e.has(`secnumdepth`)){let t=Math.max(0,...w.map((t,n)=>e.has(t)?n:0));o.section={enabled:(e.get(`secnumdepth`)??5)>=0,maxLevel:(e.get(`secnumdepth`)??5)+1,start:w.slice(0,t+1).map((n,r)=>(e.get(n)??0)+ +(r===t))},s=[...n.matchAll(/\\(chapter|section|subsection|subsubsection|paragraph|subparagraph)(\*)?(?=\{)/g)].map(e=>!e[2]),n=n.replace(/\\(chapter|section|subsection|subsubsection|paragraph|subparagraph)(\*)?(?=\{)/g,`\\$1*`)}for(let t of[`figure`,`table`,`code`,`exercise`,`example`]){let n=t===`code`?`lstlisting`:t;e.has(n)&&(o[t]={enabled:!0,start:(e.get(n)??0)+1})}n=n.replace(/\\renewcommand\{\\(figure|table|lstlisting|exercise|example)name\}\{([^{}]*)\}/g,(e,t,n)=>{let r=t===`lstlisting`?`code`:t;return o[r]?(o[r].label=n.replace(/\\([%{}\\])/g,`$1`),``):e}),n=n.replace(/\\renewcommand\{\\the(figure|table|lstlisting|exercise|example)\}\{([^{}]*)\\arabic\{\1\}\}/g,(e,t,n)=>{let r=t===`lstlisting`?`code`:t;return o[r]?(o[r].prefix=n,``):e})}return t===`latex`&&(n=n.replace(/\\counterwithout\{(figure|table|lstlisting|exercise|example)\}\{chapter\}/g,(e,t)=>{let n=o[t===`lstlisting`?`code`:t];return n?.enabled?(n.within=!1,``):e})),n=n.replace(/TPNUMBERINGLITERAL(\d+)END/g,(e,t)=>r[Number(t)]??e),{source:n,config:o,headingStates:s}}function te(e){let t=`[-+]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:[eE][-+]?\\d+)?`,n=RegExp(`^${t}$`),r=RegExp(`^(?:0|${t}(?:deg|grad|rad|turn))$`),i=RegExp(`^(?:0|${t}(?:%|px|pt|em|rem|ex|cm|mm|in|vw|vh|vmin|vmax))$`),a=(e,t=!1)=>{let n=[],r=0,i=0;for(let a=0;a<e.length;a++){let o=e[a];if(o===`(`&&r++,o===`)`&&r--,r<0)return[];if(r===0&&(o===`,`||t&&/\s/.test(o||``))){if(a>i)n.push(e.slice(i,a).trim());else if(o===`,`)return[];i=a+1}}return r===0?(i<e.length&&n.push(e.slice(i).trim()),n):[]},o=e=>{let t=/^(calc|min|max|clamp|var)\(([\s\S]*)\)$/.exec(e);if(!t)return!1;let s=t[2]||``;if(t[1]===`var`){let e=a(s);return e.length>=1&&e.length<=2&&/^--[a-zA-Z_][\w-]*$/.test(e[0]||``)&&(!e[1]||n.test(e[1])||r.test(e[1])||i.test(e[1])||o(e[1]))}let c=a(s);if(!c.length||s.trim().endsWith(`,`)||t[1]===`calc`&&c.length!==1||t[1]===`clamp`&&c.length!==3)return!1;let l=s,u=``;for(let e=0;e<l.length;){let t=/^(?:var|calc|min|max|clamp)\(/.exec(l.slice(e));if(!t){u+=l[e++];continue}let n=1,r=e+t[0].length;for(;r<l.length&&n;)l[r]===`(`&&n++,l[r]===`)`&&n--,r++;if(n||!o(l.slice(e,r)))return!1;u+=`1`,e=r}return/^[\d.eE+*/%(),\s-]*(?:(?:px|pt|em|rem|ex|cm|mm|in|vw|vh|vmin|vmax|deg|grad|rad|turn)[\d.eE+*/%(),\s-]*)*$/.test(u)&&/\d/.test(u)},s=0,c=0;for(;s<e.length;){for(;/\s/.test(e[s]||``)&&s<e.length;)s++;if(s===e.length)break;let t=/^(matrix3d|matrix|translate3d|translate[XYZ]?|scale3d|scale[XYZ]?|rotate3d|rotate[XYZ]?|skew[XY]?|perspective)\(/.exec(e.slice(s));if(!t)return!1;let l=1,u=s+t[0].length,d=u;for(;u<e.length&&l;)e[u]===`(`&&l++,e[u]===`)`&&l--,u++;if(l)return!1;let f=a(e.slice(d,u-1),!0),p=t[1]||``;if(!(p===`matrix3d`?[16]:p===`matrix`?[6]:p===`rotate3d`?[4]:p.endsWith(`3d`)?[3]:[`scale`,`translate`,`skew`].includes(p)?[1,2]:[1]).includes(f.length)||f.some((e,t)=>!(p.startsWith(`matrix`)||p.startsWith(`scale`)||p===`rotate3d`&&t<3?n:p.startsWith(`rotate`)||p.startsWith(`skew`)?r:i).test(e)&&!o(e)))return!1;s=u,c++}return c>0}var A=e=>e.replaceAll(`&`,`&amp;`).replaceAll(`"`,`&quot;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`),ne=e=>e.replace(/&(quot|amp|lt|gt|#39);/g,(e,t)=>({quot:`"`,amp:`&`,lt:`<`,gt:`>`,"#39":`'`})[t]),re=[`list-label`,`list-start`,`list-itemsep`,`list-topsep`,`list-leftmargin`,`list-resume`,`list-item-labels`,`list-item-markup`,`list-item-html`],ie=[`image-angle`,`image-scale`,`image-trim`,`image-clip`,`image-fit`,`image-origin`,`image-transform`,`image-attributes`];function j(e){return Object.entries(e).map(([e,t])=>` ${e}="${A(t)}"`).join(``)}function M(e){return/^(?:0|\d+(?:\.\d+)?(?:px|pt|em|rem|ex|cm|mm|in))$/.test(e)}function ae(e){let t=[];if(e[`image-transform`]){let n=e[`image-transform`];if(!te(n))throw SyntaxError(`Invalid image-transform`);if(e[`image-scale`]||e[`image-angle`])throw SyntaxError(`image-transform cannot be combined with image-scale or image-angle`);t.push(`transform:${n}`)}let n=e[`image-scale`],r=e[`image-angle`];for(let e of[n,r])if(e&&!/^-?\d+(?:\.\d+)?$/.test(e))throw SyntaxError(`Invalid image transform`);if(n&&Number(n)<=0)throw SyntaxError(`Image scale must be positive`);if((n||r)&&t.push(`transform:${n?`scale(${n})`:``}${n&&r?` `:``}${r?`rotate(${-Number(r)}deg)`:``}`),e[`image-fit`]){if(e[`image-fit`]!==`contain`)throw SyntaxError(`Invalid image-fit`);t.push(`object-fit:contain`)}if(e[`image-origin`]){let n=e[`image-origin`];if(!/^(?:(?:left|center|right|top|bottom|0|\d+(?:\.\d+)?(?:%|px|pt|em|rem))(?:\s+|$)){1,2}$/.test(n))throw SyntaxError(`Invalid image-origin`);t.push(`transform-origin:${n}`)}let i=e[`image-trim`]?.trim().split(/\s+/);if(i&&(i.length!==4||i.some(e=>!M(e))))throw SyntaxError(`image-trim expects left bottom right top lengths`);if(e[`image-clip`]&&![`true`,`false`].includes(e[`image-clip`]))throw SyntaxError(`Invalid image-clip`);return i&&e[`image-clip`]===`true`&&t.push(`clip-path:inset(${i[3]} ${i[2]} ${i[1]} ${i[0]})`),t.join(`;`)}function oe(e,t){if(t===`1`)return String(e);if(t.toLowerCase()===`a`){let n=``;for(let t=e;t>0;t=Math.floor((t-1)/26))n=String.fromCharCode(97+(t-1)%26)+n;return t===`A`?n.toUpperCase():n}let n=``,r=e;for(let[e,t]of[[1e3,`M`],[900,`CM`],[500,`D`],[400,`CD`],[100,`C`],[90,`XC`],[50,`L`],[40,`XL`],[10,`X`],[9,`IX`],[5,`V`],[4,`IV`],[1,`I`]])for(;r>=e;)n+=t,r-=e;return t===`i`?n.toLowerCase():n}function se(e,t){let n=[],r=new Map;return e.replace(/<!--[\s\S]*?-->|<(?:script|style)\b[^>]*>[\s\S]*?<\/(?:script|style)>|<[^>]+>/gi,e=>{let i=e,a=/^<\/?([\w-]+)/.exec(i)?.[1]?.toLowerCase();if(!a)return i;let o=e=>RegExp(`\\s${e}="([^"]*)"`).exec(i)?.[1],s={};for(let e of a===`img`?ie:re){let t=o(e);t!==void 0&&(s[e]=ne(t))}let c=()=>{for(let e of Object.keys(s))i=i.replace(RegExp(`\\s${e}="[^"]*"`),``)},l=e=>/\sstyle="/.test(i)?i.replace(/\sstyle="/,` style="${A(e)};`):i.replace(/>$/,` style="${A(e)}">`);if(a===`img`&&Object.keys(s).length){c();let e=ae(s);return i=e?l(e):i,s[`image-attributes`]?N(i.replace(/\/?>$/,`${j({"tp-attributes":s[`image-attributes`]})}>`)):i}if(a===`ol`||a===`ul`){if(i.startsWith(`</`)){let e=n.pop();return e&&r.set(`${e.tag}/${e.depth}`,e.count),i}let e=n.filter(e=>e.tag===a).length,t=Number(s[`list-start`]||o(`start`)||1);if(!Number.isSafeInteger(t)||t<1||t>1e5)throw SyntaxError(`Invalid list-start`);if(s[`list-resume`]&&![`true`,`false`].includes(s[`list-resume`]))throw SyntaxError(`Invalid list-resume`);s[`list-resume`]===`true`&&(t=(r.get(`${a}/${e}`)??t-1)+1);let u=[],d=s[`list-item-html`]??s[`list-item-markup`]??s[`list-item-labels`];if(d)for(let e of d.split(`;`)){let t=/^\s*([1-9][0-9]*)=(.*)$/.exec(e);if(!t||Number(t[1])>1e5)throw SyntaxError(`Invalid list-item-labels`);let n=Number(t[1])-1;if(u[n]!==void 0)throw SyntaxError(`Duplicate item label`);u[n]=decodeURIComponent(t[2]||``)}let f={tag:a,options:s,count:t-1,depth:e,index:0,labels:u};if(n.push(f),!Object.hasOwn(s,`list-label`))return c(),i.replace(/>$/,`${j(Object.fromEntries(Object.entries(s).map(([e,t])=>[`data-tp-${e}`,t])))}>`);for(let e of[`list-itemsep`,`list-topsep`,`list-leftmargin`])if(s[e]&&!M(s[e]))throw SyntaxError(`Invalid ${e}`);if(/@(?![1aAiI@])/.test(s[`list-label`]||``))throw SyntaxError(`Invalid list-label placeholder`);return c(),s[`list-start`]=String(t),i=i.replace(/>$/,`${j(Object.fromEntries(Object.entries(s).map(([e,t])=>[`data-tp-${e}`,t])))}>`),l(`list-style:none;padding-left:${s[`list-leftmargin`]||`1.8em`};margin-block:${s[`list-topsep`]||`0.5em`}`)}if(a===`li`&&!i.startsWith(`</`)){let e=n.at(-1);if(!e)return i;e.count++;let r=e.labels[e.index++];if(!Object.hasOwn(e.options,`list-label`)){if(r==null)return i;let n=e.options[`list-item-html`]?r:e.options[`list-item-markup`]&&t?t(r):A(r);return`${l(`list-style:none`)}<span data-tp-list-override="">${n}</span> `}let a=r??(e.options[`list-label`]||``).replace(/@([1aAiI@])/g,(t,n)=>n===`@`?`@`:oe(e.count,n));return`${l(`position:relative;margin-block:${e.options[`list-itemsep`]||`0.25em`}`)}<span data-tp-list-marker${r==null?``:` data-tp-list-override=""`} style="position:absolute;right:100%;padding-right:0.5em;white-space:nowrap">${r!=null&&e.options[`list-item-html`]?a:r!=null&&e.options[`list-item-markup`]&&t?t(a):A(a)}</span>`}return i})}function ce(e,t){let n=/<[a-zA-Z][^>"']*(?:(?:"[^"]*"|'[^']*')[^>"']*)*>/;return e.replace(/<!--[\s\S]*?-->|<(script|style|textarea)\b(?:[^>"']|"[^"]*"|'[^']*')*>[\s\S]*?<\/\1\s*>|<[a-zA-Z][^>"']*(?:(?:"[^"]*"|'[^']*')[^>"']*)*>/gi,e=>e.startsWith(`<!--`)?e:e.replace(n,t))}function N(e){return ce(e,e=>{let t=/\btp-attributes="([^"]*)"/.exec(e)?.[1];if(t===void 0)return e;let n=JSON.parse(decodeURIComponent(t));if(!n||typeof n!=`object`||Array.isArray(n)||Object.entries(n).some(([e,t])=>!/^[a-zA-Z_:][\w:.-]*$/.test(e)||typeof t!=`string`))throw SyntaxError(`Invalid tp-attributes`);let r=e.replace(/\s+tp-attributes="[^"]*"/,``),i=/ data-tp-pivot-authored=(?:'([^']*)'|"([^"]*)")/.exec(r);if(i){let e=(i[1]||i[2]||`{}`).replace(/&(quot|amp|lt|gt|#39);/g,(e,t)=>({quot:`"`,amp:`&`,lt:`<`,gt:`>`,"#39":`'`})[t]||``),t=JSON.parse(e);delete t[`tp-attributes`],Object.assign(t,n),r=r.replace(i[0],j({"data-tp-pivot-authored":JSON.stringify(t)}))}for(let e of Object.keys(n))r=r.replace(RegExp(` ${e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}="[^"]*"`,`g`),``);let a=j(n).replace(/\r/g,`&#13;`).replace(/\n/g,`&#10;`).replace(/\t/g,`&#9;`);return r.replace(/(\/?>)$/,`${a}$1`)})}function le(e){let[t,...n]=e.split(`;`),r=/^(\d+):(\d+):(inline|blocks)$/.exec(t||``);if(!r)throw SyntaxError(`Invalid figure-layout`);let i={index:Number(r[1]),count:Number(r[2]),inline:r[3]===`inline`,attributes:{},caption:{}};for(let e of n){if(e===`caption-present=true`){i.captionPresent=!0;continue}if(e.startsWith(`unwrap=`)){if(i.unwrap=e.slice(7).split(`,`).map(Number),i.unwrap.some(e=>!Number.isInteger(e)||e<0))throw SyntaxError(`Invalid figure unwrap index`);continue}let t=/^(figure|caption)\.([^=]+)=(.*)$/.exec(e);if(!t)throw SyntaxError(`Invalid figure-layout attribute`);let n=t[1]===`figure`?i.attributes:i.caption;n&&(n[t[2]||``]=decodeURIComponent(t[3]||``))}if(!Number.isInteger(i.index)||i.index<0||!Number.isInteger(i.count)||i.count<0)throw SyntaxError(`Invalid figure-layout`);for(let e of[i.attributes,i.caption])if(e&&Object.entries(e).some(([e,t])=>!/^[a-zA-Z_:][\w:.-]*$/.test(e)||typeof t!=`string`))throw SyntaxError(`Invalid figure attributes`);return i}function P(e){let t=[],n=0,r=0;for(let i of e.matchAll(/<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>|<\/?[a-zA-Z][^>"']*(?:(?:"[^"]*"|'[^']*')[^>"']*)*>/gi)){let a=i[0];if(a.startsWith(`<!--`))continue;let o=/^<\/?([\w-]+)/.exec(a)?.[1]?.toLowerCase();a.startsWith(`</`)?n--:!i[1]&&!/\/>$/.test(a)&&!/^(?:area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/.test(o||``)&&n++,n===0&&(t.push(e.slice(r,i.index+a.length).trim()),r=i.index+a.length)}if(n||e.slice(r).trim())throw SyntaxError(`Invalid figure body`);return t}function ue(e,t){let n=le(t),r=P(e);if(n.index+n.count>r.length)throw SyntaxError(`Invalid figure caption range`);for(let e of n.unwrap||[]){if(e>=r.length||!/^<p>/.test(r[e]||``))throw SyntaxError(`Invalid unwrapped figure paragraph`);r[e]=(r[e]||``).replace(/^<p>([\s\S]*)<\/p>$/,`$1`)}let i=r.slice(n.index,n.index+n.count).join(`
`);return n.inline&&(i=i.replace(/^<p>([\s\S]*)<\/p>$/,`$1`)),(n.count||n.captionPresent)&&r.splice(n.index,n.count,`<figcaption${j(n.caption||{})}>${i}</figcaption>`),`<figure${j(n.attributes||{})}>${r.map(e=>e.replace(/^<p>\s*(<img\b[^>]*>)\s*<\/p>$/,`$1`)).join(`
`)}</figure>`}var de=[`src`,`controls`,`autoplay`,`loop`,`muted`,`preload`,`poster`,`aria-label`,`width`,`height`,`id`,`sources`,`tracks`,`fallback-inline`,`children-order`,`fallback-unwrap`,`tp-attributes`],fe=e=>e.replaceAll(`&`,`&amp;`).replaceAll(`"`,`&quot;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`
`,`&#10;`).replaceAll(`\r`,`&#13;`).replaceAll(`	`,`&#9;`);function F(e,t,n=``){if(![`audio`,`video`].includes(e))throw SyntaxError(`Media kind must be audio or video`);let r={};for(let[e,n]of Object.entries(t)){if(!de.includes(e))throw SyntaxError(`Unknown media option: ${e}`);if(![`sources`,`tracks`,`fallback-inline`,`children-order`,`fallback-unwrap`].includes(e))if([`controls`,`autoplay`,`loop`,`muted`].includes(e)){if(![``,`true`,`false`].includes(n))throw SyntaxError(`Invalid media boolean: ${e}`);n!==`false`&&(r[e]=``)}else n&&(r[e]=n)}if(r.preload&&![`none`,`metadata`,`auto`].includes(r.preload))throw SyntaxError(`Invalid media preload`);let i=e=>Object.entries(e).map(([e,t])=>` ${e}="${fe(t)}"`).join(``),a=[`sources`,`tracks`].map(e=>{if(!t[e])return``;let n=JSON.parse(t[e]);if(!Array.isArray(n))throw SyntaxError(`${e} must be a JSON array`);return n.map(t=>{if(!t||typeof t!=`object`||Array.isArray(t))throw SyntaxError(`Invalid ${e} entry`);let n={};for(let[r,i]of Object.entries(t)){if(!/^[a-zA-Z_:][\w:.-]*$/.test(r)||typeof i!=`string`&&!(r==="default"&&typeof i==`boolean`))throw SyntaxError(`Invalid ${e} attribute`);if(r==="default"){if(i===!0||i===`true`||i===``)n.default=``;else if(i!==!1&&i!==`false`)throw SyntaxError(`Invalid track default`)}else n[r]=String(i)}if(!n.src)throw SyntaxError(`Missing ${e} URL`);if(e===`tracks`&&n.kind&&![`subtitles`,`captions`,`descriptions`,`chapters`,`metadata`].includes(n.kind))throw SyntaxError(`Invalid track kind`);return`<${e===`sources`?`source`:`track`}${i(n)}>`}).join(``)}).join(``);t[`fallback-inline`]===`true`&&(n=n.trim().replace(/^<p>([\s\S]*)<\/p>$/,`$1`)),t[`children-order`]&&(r[`data-tp-children-order`]=t[`children-order`]),t[`fallback-unwrap`]&&(r[`data-tp-fallback-unwrap`]=t[`fallback-unwrap`]);let o=`<${e}${i(r)}>${a}${n}</${e}>`;return n||!t[`children-order`]?.includes(`b`)?I(o):o}function pe(e){let t=e=>e.replace(/&(quot|#39|amp|lt|gt);/g,(e,t)=>({quot:`"`,"#39":`'`,amp:`&`,lt:`<`,gt:`>`})[t]);return e.replace(/<(?:img|tp-native-media)\b([^>]*?)(?:\/>|>)(?:<\/tp-native-media>)?/g,(e,n)=>{let r=Object.fromEntries([...n.matchAll(/([\w-]+)="([^"]*)"/g)].map(e=>[e[1],t(e[2]||``)])),i=r.media;if(!i)return e;let a={};for(let[e,t]of Object.entries(r)){if(e===`media`||e===`alt`)continue;let n=e.replace(/^media-/,``);(n!==`src`||t!==`tp-media-sources`)&&(a[n]=t)}return r.alt&&!a[`aria-label`]&&(a[`aria-label`]=r.alt),F(i,a)})}function I(e){return e.replace(/<(audio|video)\b([^>]*data-tp-children-order="([^"]*)"[^>]*)>([\s\S]*?)<\/\1>/g,(e,t,n,r,i)=>{let a={s:[],t:[],b:[]};for(let e of P(i))a[/^<source\b/.test(e)?`s`:/^<track\b/.test(e)?`t`:`b`]?.push(e);let o=/data-tp-fallback-unwrap="([^"]*)"/.exec(n)?.[1]?.split(`,`).map(Number)||[];for(let e of o){if(!/^<p>/.test(a.b?.[e]||``))throw SyntaxError(`Invalid media fallback unwrap`);a.b[e]=(a.b[e]||``).replace(/^<p>([\s\S]*)<\/p>$/,`$1`)}let s=r.split(`,`);if(new Set(s).size!==s.length||s.length!==Object.values(a).reduce((e,t)=>e+t.length,0))throw SyntaxError(`Invalid media children order`);let c=s.map(e=>{let t=/^([stb])(\d+)$/.exec(e),n=t&&a[t[1]||``]?.[Number(t[2])];if(n==null)throw SyntaxError(`Invalid media child index`);return n}).join(``);return`<${t}${n.replace(/ data-tp-(?:children-order|fallback-unwrap)="[^"]*"/g,``)}>${c}</${t}>`})}var me=e=>e.replace(/&(quot|amp|lt|gt|#39);/g,(e,t)=>({quot:`"`,amp:`&`,lt:`<`,gt:`>`,"#39":`'`})[t]||``);function L(e){for(let t of e.matchAll(/<(blockquote|tp-native-figure|tp-native-media)\b([^>]*)>/g)){let n=Object.fromEntries([...(t[2]||``).matchAll(/([\w-]+)="([^"]*)"/g)].map(e=>[e[1]||``,me(e[2]||``)]));if(!n[`figure-layout`]&&!n[`media-container`]&&t[1]!==`tp-native-media`)continue;let r=RegExp(`<\\/?${t[1]}\\b[^>]*>`,`g`);r.lastIndex=t.index+t[0].length;let i=1,a=r.exec(e);for(;a&&(i+=a[0].startsWith(`</`)?-1:1,i);)a=r.exec(e);if(!a)throw SyntaxError(`Unclosed native container`);let o=L(e.slice(t.index+t[0].length,a.index)),s;if(n[`figure-layout`])s=ue(o,n[`figure-layout`]);else if(n[`media-container`]){let e=/^\s*(?:<p>)?(<(audio|video)\b[^>]*>)([\s\S]*?)<\/\2>(?:<\/p>)?/.exec(o);if(!e)throw SyntaxError(`Media container requires a native media first`);let t=o.slice(e[0].length);n[`media-container`]===`inline`&&(t=t.trim().replace(/^<p>([\s\S]*)<\/p>$/,`$1`)),s=I(`${e[1]}${e[3]}${t}</${e[2]}>`)}else{let{media:e,...t}=n;s=F(e||``,t,o)}return L(e.slice(0,t.index)+s+e.slice(a.index+a[0].length))}return e}function he(e){let t=new Map,n=new Set;for(let r of e.split(`;`)){let e=/^\s*([1-9]\d*),([1-9]\d*)\/(border(?:-(?:top|right|bottom|left))?(?:-(?:width|style|color))?)\s*=\s*(.*?)\s*$/.exec(r);if(!e)throw SyntaxError(`Invalid cell-borders entry`);let[,i,a,o,s]=e;if(!s||!ge(s))throw SyntaxError(`Invalid cell-borders value`);let c=`${i},${a}`,l=`${c}/${o}`;if(n.has(l))throw SyntaxError(`Duplicate cell border`);n.add(l),t.set(c,`${t.get(c)||``}${o}:${s};`)}return t}function ge(e){let t=`(?:#[0-9a-fA-F]{3,8}|[a-zA-Z]+|var\\(--[a-zA-Z0-9_-]+\\)|(?:rgb|rgba|hsl|hsla)\\([0-9.,% /+-]+\\))`,n=`(?:0|(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|pt|em|rem|ex|cm|mm|in)|thin|medium|thick)`;return RegExp(`^(?:${t}|${n})(?: +(?:${t}|${n})){0,11}$`).test(e)}function _e(e,t){let n=he(e),r=new Set;if(t.forEach((e,t)=>{let i=t+1,a=1;for(let t of e){for(;r.has(`${i},${a}`);)a++;let e=`${i},${a}`,o=n.get(e);o&&(t.apply(o),n.delete(e));for(let e=i;e<i+t.rowspan;e++)for(let n=a;n<a+t.colspan;n++)r.add(`${e},${n}`);a+=t.colspan}}),n.size)throw SyntaxError(`cell-borders must address an existing cell origin`)}function ve(e){let t=e.split(/(<!--[\s\S]*?-->|<(?:script|style)\b[^>]*>[\s\S]*?<\/(?:script|style)>|<[^>]+>)/gi),n=[];return t.forEach((e,r)=>{if(/^<table\b/i.test(e)){let i=/\sdata-tp-cell-borders="([^"]*)"/.exec(e)?.[1]||``;n.push({value:i,rows:[]}),t[r]=e.replace(/\sdata-tp-cell-borders="[^"]*"/,``)}else if(/^<\/table\s*>/i.test(e)){let e=n.pop();e?.value&&_e(e.value,e.rows)}else{let i=n.at(-1);if(!i)return;if(/^<tr\b/i.test(e))i.rows.push([]);else if(/^<t[dh]\b/i.test(e)){let n=t=>Number(RegExp(`\\s${t}="([0-9]+)"`).exec(e)?.[1]||1);i.rows.at(-1)?.push({rowspan:n(`rowspan`),colspan:n(`colspan`),apply:n=>{t[r]=/\sstyle="/.test(e)?e.replace(/\sstyle="([^"]*)"/,(e,t)=>` style="${t};${n}"`):e.replace(/>$/,` style="${n}">`)}})}}}),t.join(``)}function ye(e){let t=e.trim().split(/[ ,]+/);if(!t.length||t.some(e=>!/^(?:auto|(?:[1-9]\d*(?:\.\d+)?|0?\.\d+)?\*|(?:\d+(?:\.\d+)?)(?:px|pt|em|rem|ex|cm|mm|in|%))$/.test(e)))throw SyntaxError(`Invalid column-widths`);return t}function be(e){let t=e.map(e=>e.endsWith(`*`)?Number(e.slice(0,-1)||1):0),n=t.reduce((e,t)=>e+t,0),r=e.filter(e=>e!==`auto`&&!e.endsWith(`*`));return e.map((e,i)=>t[i]?`calc((100%${r.map(e=>` - ${e}`).join(``)}) * ${t[i]} / ${n})`:e)}function xe(e,t=``,n=``){let r=ye(e);if(t&&!/^(?:auto|\d+(?:\.\d+)?(?:px|pt|em|rem|ex|cm|mm|in|%))$/.test(t))throw SyntaxError(`Invalid table-width`);if(n&&![`auto`,`fixed`].includes(n))throw SyntaxError(`Invalid table-layout`);let i=be(r),a=t||(r.some(e=>e.endsWith(`*`))?`100%`:``);return{style:`${a?`width:${a};`:``}${n?`table-layout:${n};`:``}`,columns:`<colgroup>${r.map((e,t)=>`<col data-tp-column-width="${e}" style="width:${i[t]}">`).join(``)}</colgroup>`}}function Se(e){return e.replace(/<table\b([^>]*)>(\s*<caption\b[^>]*>[\s\S]*?<\/caption>)?\s*(?:<colgroup>[\s\S]*?<\/colgroup>)?/g,(e,t,n=``)=>{let r=e=>RegExp(`(?:^|\\s)(?:data-tp-)?${e}="([^"]*)"`).exec(t)?.[1]||``,i=r(`column-widths`);if(!i)return e;let a=xe(i,r(`table-width`),r(`table-layout`)),o=t.replace(/\s(?:data-tp-)?(?:column-widths|table-width|table-layout)="[^"]*"/g,``);return`<table${a.style?/\sstyle="/.test(o)?o.replace(/\sstyle="/,` style="${a.style}`):`${o} style="${a.style}"`:o}>${n}${a.columns}`})}function R(e,t,n,r){let i=globalThis;try{for(;i.window&&i.window.parent!==i.window;){let e=i.window.parent;e.document,i=e}}catch{}let a=Symbol.for(`@tp/loaded-tools`),o=Reflect.get(i,a);o||(o=new Set,Reflect.set(i,a,o)),!o.has(e)&&(o.add(e),i.console.info(`[tp-${e}] ${t}${n?` ${n}`:``} loaded${r?` (${r})`:``}.`))}var z=`https://cdn.jsdelivr.net/pyodide/v0.29.3/full/`,Ce=`${z}pyodide.js`,B,V,H=Promise.resolve(),U=0,we=15e3;function W(e){return new Promise((t,n)=>{let r=document.createElement(`script`),i=e=>{clearTimeout(s),r.removeEventListener(`load`,a),r.removeEventListener(`error`,o),e?(r.remove(),n(e)):t()},a=()=>i(),o=()=>i(Error(`Unable to load Pyodide from ${e}.`)),s=setTimeout(()=>i(Error(`Timed out loading Pyodide from ${e}.`)),we);r.src=e,r.addEventListener(`load`,a),r.addEventListener(`error`,o),document.head.append(r)})}function Te(e){return typeof document>`u`?Promise.reject(Error(`Pyodide requires a browser document.`)):window.loadPyodide===void 0?(B===void 0&&(B=W(e).catch(()=>{if(window.loadPyodide!==void 0)return;let t=new URL(e,document.baseURI);return t.searchParams.set(`tp-retry`,String(Date.now())),W(t.href)}).catch(e=>{throw B=void 0,e})),B):Promise.resolve()}async function Ee(e){return V===void 0&&(V=(async()=>{await Te(e.pyodideUrl??Ce);let t=window.loadPyodide;if(t===void 0)throw Error(`Pyodide did not initialize.`);let n=e.initializationTimeout??6e4;if(!Number.isFinite(n)||n<=0)throw RangeError(`initializationTimeout must be a positive finite duration.`);let r=t({indexURL:e.indexURL??z}),i=await new Promise((e,t)=>{let i=setTimeout(()=>t(Error(`Pyodide initialization timed out after ${n} ms. Check the connection and retry the conversion.`)),n);r.then(t=>{clearTimeout(i),e(t)},e=>{clearTimeout(i),t(e)})});return R(`pyodide`,`Pyodide`,i.version),i})().catch(e=>{throw V=void 0,e})),V}async function De(e,t,n){let r=n.signal,i=[`docutils`,`pygments`];if(U===0||e.lockfile===void 0){await e.loadPackage([...i,...t.packages??[]]);return}let a=new Set(Object.keys(e.loadedPackages??{}).map(e=>e.toLowerCase())),o=[],s=()=>{for(let e of o)URL.revokeObjectURL(e)};r.addEventListener(`abort`,s,{once:!0});try{let n=await Promise.all(i.filter(e=>!a.has(e)).map(async n=>{let i=e.lockfile?.packages[n];if(!i||!/^[a-f0-9]{64}$/i.test(i.sha256))throw Error(`Missing integrity metadata for ${n}.`);let a=new URL(t.indexURL??z,document.baseURI).href,s=new URL(i.file_name,a.endsWith(`/`)?a:`${a}/`),c=s.pathname.split(`/`).at(-1);if(!c?.endsWith(`.whl`))throw Error(`Invalid wheel filename for ${n}.`);s.searchParams.set(`tp-retry`,`${Date.now()}-${U}`);let l=i.sha256.match(/../g)?.map(e=>Number.parseInt(e,16))??[],u=await fetch(s.href,{signal:r,integrity:`sha256-${btoa(String.fromCharCode(...l))}`});if(!u.ok)throw Error(`Unable to download ${n}: HTTP ${u.status}.`);let d=await u.arrayBuffer();r.throwIfAborted();let f=URL.createObjectURL(new Blob([d],{type:`application/zip`}));return o.push(f),`${f}#/${c}`}));r.throwIfAborted(),await e.loadPackage([...n,...(t.packages??[]).filter(e=>!i.includes(e))])}catch(e){throw n.abort(),e}finally{r.removeEventListener(`abort`,s),s()}}function Oe(e){if(typeof e==`string`)return e;if(typeof e==`object`&&e&&`toJs`in e&&typeof e.toJs==`function`){let t=e.toJs();if(`destroy`in e&&typeof e.destroy==`function`&&e.destroy(),typeof t==`string`)return t}throw TypeError(`Docutils conversion did not return a JSON string.`)}var G=class{options;constructor(e={}){this.options={...e}}configure(e){this.options={...this.options,...e}}async process(e){let t=ee(e,`restructuredtext`);t.config.equation??=this.options.equationNumbering,e=t.source;let n=this.options,r=H.then(async()=>{let r=await Ee(n),i=n.packageTimeout??6e4;if(!Number.isFinite(i)||i<=0)throw RangeError(`packageTimeout must be a positive finite duration.`);let a=V,o=new AbortController,s=De(r,n,o);await new Promise((e,t)=>{let n=setTimeout(()=>{V===a&&(V=void 0,U++),o.abort(),t(Error(`Python package loading timed out after ${i} ms. Check the connection and retry the conversion.`))},i);s.then(()=>{clearTimeout(n),e()},e=>{clearTimeout(n),t(e)})});let c=new Set(Object.keys(r.loadedPackages??{}).map(e=>e.toLowerCase())),l=[`docutils`,`pygments`].filter(e=>r.loadedPackages!==void 0&&!c.has(e));if(l.length>0)throw Error(`Unable to load Python packages: ${l.join(`, `)}. Check the connection and retry the conversion.`);for(let e of[`docutils`,`pygments`,...n.packages??[]])R(`python-${e}`,e);let u={report_level:2,halt_level:5,raw_enabled:!0,file_insertion_enabled:!1,syntax_highlight:`none`,math_output:`MathJax https://cdn.jsdelivr.net/npm/mathjax@4/tex-svg.js`,...n.settings},d=n.webComponents===!1?[]:b(e),f=n.webComponents===!1?[]:x(e);r.globals.set(`tp_rst_source`,e),r.globals.set(`tp_rst_settings`,JSON.stringify(u)),r.globals.set(`tp_rst_component_names`,JSON.stringify(d)),r.globals.set(`tp_rst_component_role_names`,JSON.stringify(f)),r.globals.set(`tp_rst_doctest`,n.doctest===!0),r.globals.set(`tp_rst_result`,``);try{await r.runPythonAsync(C);let e=Oe(r.globals.get(`tp_rst_result`)),n=JSON.parse(e);return n.html=N(pe(L(se(ve(Se(n.html)))))),n.html=O(n.html,t.config),n}finally{r.globals.delete(`tp_rst_source`),r.globals.delete(`tp_rst_settings`),r.globals.delete(`tp_rst_component_names`),r.globals.delete(`tp_rst_component_role_names`),r.globals.delete(`tp_rst_doctest`),r.globals.delete(`tp_rst_result`)}});return H=r.then(()=>void 0,()=>void 0),r}async renderDocument(e){return this.process(e)}async parse(e){return(await this.process(e)).ast}async render(e){return(await this.process(e)).html}async convert(e){return this.render(e)}};async function K(e){let t=e.querySelectorAll(`.math, [data-mathjax-tex], [data-mathjax-asciimath]`);if(t.length===0)return;for(let e of t){if(e.hasAttribute(`data-mathjax-tex`)||e.hasAttribute(`data-mathjax-asciimath`)||e.querySelector(`math, mjx-container`))continue;let t=e.textContent?.trim()??``;e.setAttribute(`data-mathjax-tex`,t.replace(/^\\[([]|\\[)\]]$/g,``).replace(/^\\begin\{equation\*\}\s*([\s\S]*?)\s*\\end\{equation\*\}$/,`$1`)),e.setAttribute(`data-mathjax-display`,String(e.localName===`div`)),e.replaceChildren()}let{default:n}=await import(`./math3.js`).then(e=>e.t);await n.render(e)}var q=`tp-rstviewer-styles`,ke=`
.tp-rstviewer {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 0.5rem;
  margin-block: 1rem;
  overflow: visible;
  align-items: start;
}
.tp-rstviewer-toolbar {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
  align-items: end;
}
.tp-rstviewer-toolbar label,
.tp-rstviewer-start-controls label { display: grid; gap: 0.15rem; margin: 0; }
.tp-rstviewer-toolbar select,
.tp-rstviewer-start-controls select { width: 100%; height: 2.25rem; box-sizing: border-box; }
.tp-rstviewer-start,
.tp-rstviewer-end,
.tp-rstviewer-source-output,
.tp-rstviewer-output { min-inline-size: 0; max-inline-size: 100%; box-sizing: border-box; }
.tp-rstviewer-start,
.tp-rstviewer-end { grid-row: 2; align-self: start; }
.tp-rstviewer-start,
.tp-rstviewer-end {
  display: grid;
  gap: 0.5rem;
  align-content: start;
  border: 1px solid #d0d7de;
  border-radius: 0.75rem;
  background: #fff;
  overflow: hidden;
  padding: 0.5rem;
}
.tp-rstviewer-start-controls:empty { display: none; }
.tp-rstviewer pre { max-inline-size: 100%; margin: 0; overflow: auto; padding: 0; border-radius: 0.75rem; }
.tp-rstviewer pre,
.tp-rstviewer code { white-space: pre; }
.tp-rstviewer pre code { display: block; min-inline-size: max-content; white-space: inherit; }
.tp-rstviewer[data-rstviewer-layout='source'] { grid-template-columns: 1fr; }
.tp-rstviewer[data-rstviewer-layout='source'] .tp-rstviewer-end { display: none; }
.tp-rstviewer[data-rstviewer-layout='source'] .tp-rstviewer-start { grid-column: 1 / -1; inline-size: 100%; }
.tp-rstviewer[data-rstviewer-layout='output'] { grid-template-columns: 1fr; }
.tp-rstviewer[data-rstviewer-layout='output'] .tp-rstviewer-start { display: none; }
.tp-rstviewer[data-rstviewer-layout='output'] .tp-rstviewer-end { grid-column: 1 / -1; inline-size: 100%; }
@media (max-width: 60rem) {
  .tp-rstviewer { grid-template-columns: 1fr; }
  .tp-rstviewer-toolbar { grid-template-columns: 1fr; }
}
`;async function J(e,t={}){Pe(e);let n=t.parser??new G;for(let t of e.querySelectorAll(`.tp-rstviewer`))t instanceof HTMLElement&&await Ae(t,n)}async function Ae(e,t){if(e.dataset.rstviewerRendered===`true`)return;let n=e.querySelector(`.tp-rstviewer-source`),r=e.querySelector(`.tp-rstviewer-start-controls`),i=e.querySelector(`.tp-rstviewer-source-output`),a=e.querySelector(`.tp-rstviewer-output`),o=e.querySelector(`.tp-rstviewer-layout`),s=e.querySelector(`.tp-rstviewer-mode`);if(!(n instanceof HTMLTemplateElement)||!(r instanceof HTMLElement)||!(i instanceof HTMLElement)||!(a instanceof HTMLElement)||!(o instanceof HTMLSelectElement)||!(s instanceof HTMLSelectElement))return;e.dataset.rstviewerRendered=`true`;let c=n.content.textContent??``,l=Y(c),u=l[0]??{label:`Example`,source:c};if(l.length>1){let e=Me(l);r.append(e),e.addEventListener(`change`,()=>{let t=l[Number(e.value)];t!==void 0&&(u=t,d())})}let d=async()=>{i.replaceChildren(X(u.source,`restructuredtext`));let n=await t.render(u.source);if(s.value===`html`)a.replaceChildren(X(n,`html`));else{let t=document.createElement(`template`);t.innerHTML=n,await K(t.content),a.replaceChildren(t.content),e.dataset.rstviewerAllowScript===`true`&&Ne(a)}};o.addEventListener(`change`,()=>{e.dataset.rstviewerLayout=Z(o.value)}),s.addEventListener(`change`,()=>void d()),e.dataset.rstviewerLayout=Z(o.value),await d()}function Y(e){let t=e.split(`
`),n=[],r=0;for(;r<t.length;){let e=(t[r]??``).match(/^\.\.\s+example::\s*(.+?)\s*$/);if(e===null){r+=1;continue}let i=[];for(r+=1;r<t.length&&!/^\.\.\s+example::/.test(t[r]??``);)i.push(t[r]??``),r+=1;n.push({label:e[1]??`Example`,source:je(i)})}return n.length>0?n:[{label:`Example`,source:e.trim()}]}function je(e){for(;e[0]?.trim()===``;)e.shift();for(;e.at(-1)?.trim()===``;)e.pop();let t=Math.min(...e.filter(e=>e.trim()!==``).map(e=>e.match(/^\s*/)?.[0].length??0));return e.map(e=>e.slice(Math.min(t,e.length))).join(`
`)}function Me(e){let t=document.createElement(`select`);t.className=`tp-rstviewer-example`,t.setAttribute(`aria-label`,`Example`);for(let[n,r]of e.entries()){let e=document.createElement(`option`);e.value=String(n),e.textContent=r.label,t.append(e)}return t}function X(e,t){let n=document.createElement(`pre`),r=document.createElement(`code`);return r.className=`language-${t}`,r.textContent=e,n.append(r),n}function Ne(e){for(let t of e.querySelectorAll(`script`)){if(t.type.trim().toLowerCase().startsWith(`tp/`))continue;let e=document.createElement(`script`);for(let n of t.attributes)e.setAttribute(n.name,n.value);let n=t.textContent??``;e.textContent=e.type===`module`?n:`{\n${n}\n}`,t.replaceWith(e)}}function Pe(e){let t=e instanceof Document?e:e.ownerDocument??document;if(t.getElementById(q)!==null)return;let n=t.createElement(`style`);n.id=q,n.textContent=ke,t.head.append(n)}function Z(e){return e===`source`||e===`output`?e:`both`}new G;var Fe=`tp-restructuredtext-styles`,Ie=`https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.11.1/build/highlight.min.js`,Le=new WeakMap;function Re(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#39;`)}function Q(e){return i(e)}function $(e={}){return new G(e)}async function ze(e,t){let n=document.createElement(`template`);n.innerHTML=e,await K(n.content),t.replaceChildren(n.content)}async function Be(e,t={}){return $(t).render(e)}async function Ve(e){return $().parse(e)}async function He(e,t){let n=$();await ze(await n.render(e),t),await J(t,{parser:n}),await Ue(t)}async function Ue(e){let t=Array.from(e.querySelectorAll(`pre code`));if(t.length===0)return;for(let e of t){if(Array.from(e.classList).some(e=>e.startsWith(`language-`)))continue;let t=e.closest(`pre`),n=t===null?void 0:Array.from(t.classList).find(e=>e!==`code`&&e!==`literal-block`&&e!==`number-lines`);n!==void 0&&e.classList.add(`language-${n}`)}let n=await We(e.ownerDocument);for(let e of t)n.highlightElement(e)}function We(e){let t=e.defaultView;if(t?.hljs!==void 0)return Promise.resolve(t.hljs);let n=Le.get(e);if(n!==void 0)return n;let r=new Promise((n,r)=>{let i=e.createElement(`script`);i.src=Ie,i.dataset.tpRestructuredtextAsset=`highlight`,i.addEventListener(`load`,()=>{if(t?.hljs===void 0){r(Error(`Highlight.js did not initialize.`));return}s(`highlightjs`,`Highlight.js`),n(t.hljs)},{once:!0}),i.addEventListener(`error`,()=>r(Error(`Unable to load Highlight.js.`)),{once:!0}),e.head.append(i)});return Le.set(e,r),r}var Ge=class extends a{static componentStyle={id:Fe,cssText:u};static get observedAttributes(){return[`src`,`doctest`]}outputElement=document.createElement(`div`);renderToken=0;pendingVisibility=new o(this,()=>{this.render()});disconnectedCallback(){this.renderToken++,this.pendingVisibility.disconnect()}inlineSourceSnapshot=``;connectedCallback(){super.connectedCallback(),this.classList.add(`tp-restructuredtext`),this.outputElement.className=`tp-restructuredtext-output`,this.inlineSourceSnapshot=this.readInlineSource(),this.replaceChildren(this.outputElement),this.render()}attributeChangedCallback(){this.isConnected&&this.render()}get src(){return this.getAttribute(`src`)??``}set src(e){e.trim()===``?this.removeAttribute(`src`):this.setAttribute(`src`,e)}get doctest(){return this.hasAttribute(`doctest`)}set doctest(e){this.toggleAttribute(`doctest`,e)}async render(){let e=++this.renderToken;if(await Promise.resolve(),!(e!==this.renderToken||!this.isConnected)&&!this.pendingVisibility.defer()){this.removeAttribute(`data-tp-restructuredtext-rendered`);try{let{source:t,currentUrl:n}=await this.getRestructuredTextSource(),r=await l(t,`restructuredtext`,n.href);if(e!==this.renderToken)return;this.setAttribute(`data-tp-restructuredtext-source`,n.pathname),this.outputElement.setAttribute(`data-tp-source`,n.href);let i=$({doctest:this.doctest}),a=await i.renderDocument(r);await ze(c(this,a.html),this.outputElement),await J(this.outputElement,{parser:i}),await Ue(this.outputElement),a.doctest!=null&&(this.renderDoctestResults(a.doctest),this.dispatchEvent(new CustomEvent(`tp-restructuredtext-doctest`,{bubbles:!0,detail:a.doctest})))}catch(t){if(e!==this.renderToken)return;let n=t instanceof Error?t.message:String(t);this.outputElement.innerHTML=`<pre class="tp-restructuredtext-error" role="alert"><code>${Re(n)}</code></pre>`}e===this.renderToken&&(this.setAttribute(`data-tp-restructuredtext-rendered`,``),this.dispatchEvent(new CustomEvent(`tp-restructuredtext-rendered`,{bubbles:!0})))}}renderDoctestResults(e){let t=this.outputElement.querySelectorAll(`pre.doctest, pre.doctest-block`);for(let n of e.blocks){let e=t.item(n.index);if(e===null)continue;let r=n.failed===0;e.dataset.tpDoctest=r?`passed`:`failed`;let i=document.createElement(r?`p`:`details`);i.className=`tp-restructuredtext-doctest-result ${r?`is-passed`:`is-failed`}`;let a=`Doctest ${r?`passed`:`failed`} (${String(n.passed)}/${String(n.attempted)}).`;if(r)i.textContent=`✓ ${a}`,i.setAttribute(`role`,`status`);else{let e=document.createElement(`summary`);e.textContent=`✕ ${a}`;let t=document.createElement(`pre`),r=document.createElement(`code`);r.textContent=n.output,t.append(r),i.append(e,t)}e.after(i)}}async getRestructuredTextSource(){let r=this.src.trim();if(r===``)return{source:this.inlineSourceSnapshot,currentUrl:new URL(e(this))};let i=t(this,r),a=await n(i.href,{cache:`no-store`});if(!a.ok)throw Error(`Unable to load reStructuredText file: ${i.pathname} (${String(a.status)})`);return{source:await a.text(),currentUrl:i}}readInlineSource(){let e=this.querySelector(r(this,`tp/restructuredtext`));if(e instanceof HTMLScriptElement&&e.textContent!==null)return Q(e.textContent);let t=this.querySelector(`:scope > pre > code`);return t instanceof HTMLElement&&t.textContent!==null?Q(t.textContent):this.innerHTML.trim()}};customElements.get(`tp-restructuredtext`)||customElements.define(`tp-restructuredtext`,Ge);export{He as a,Ve as i,$ as n,Be as o,Q as r,Y as s,Ge as t};
//# sourceMappingURL=restructuredtext2.js.map