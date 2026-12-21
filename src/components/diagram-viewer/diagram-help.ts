/** @module components/diagram-viewer/diagram-help */
import { escapeHtml } from "@tp/tp-utilities/html";

/** One complete source per example, including every C4 and railroad variant. */
const groups = [
	{
		title: "Processes and decisions",
		examples: [
			{
				name: "Flowchart",
				purpose:
					"Connect steps and decisions. Use LR for left to right, RL for right to left, TD or TB for top to bottom and BT for bottom to top. The graph header also works.",
				source: `flowchart LR
  A[Start] --> B{Ready?}
  B -->|Yes| C[Go]
  B -->|No| A`,
			},
			{
				name: "Swimlanes",
				purpose: "Group actions by participant and connect steps across lanes.",
				source: `swimlane-beta
  subgraph Student
    A[Ask]
  end
  subgraph Teacher
    B[Reply]
  end
  A --> B`,
			},
			{
				name: "Sequence",
				purpose:
					"Read messages from top to bottom. A dashed arrow marks the reply.",
				source: `sequenceDiagram
  Ada->>Sam: Question
  Sam-->>Ada: Answer`,
			},
			{
				name: "State machine",
				purpose:
					"Show how events change a state. The [*] marker denotes a start or end.",
				source: `stateDiagram-v2
  [*] --> Idle
  Idle --> Busy: Start
  Busy --> Idle: Stop`,
			},
			{
				name: "User journey",
				purpose:
					"Rate steps in an experience from 1 to 5 and name the people involved.",
				source: `journey
  title First lesson
  section Study
    Read: 3: Ada
    Practice: 5: Ada`,
			},
			{
				name: "Event modeling",
				purpose: "Show how a command leads to an event over time.",
				source: `eventmodeling
  entity Book
  entity Booked
  tf 1 cmd Book
  tf 2 evt Booked ->> 1`,
			},
			{
				name: "Fishbone (Ishikawa)",
				purpose:
					"Group possible causes under a single effect. Indent each level.",
				source: `ishikawa
  Delay
    Travel
      Traffic
    Weather
      Rain`,
			},
			{
				name: "Cynefin",
				purpose: "Classify situations by the kind of decision they require.",
				source: `cynefin-beta
  complex
    "Research"
  clear
    "Routine"`,
			},
		],
	},
	{
		title: "Software and systems",
		examples: [
			{
				name: "Class",
				purpose:
					"Describe classes, operations and inheritance. Bird inherits from Animal.",
				source: `classDiagram
  Animal <|-- Bird
  Bird : +fly()`,
			},
			{
				name: "Entity relationship",
				purpose:
					"Model relationships and cardinalities. Each book has one author here.",
				source: `erDiagram
  AUTHOR ||--o{ BOOK : writes`,
			},
			{
				name: "Requirement",
				purpose: "Specify a requirement, its risk and its verification method.",
				source: `requirementDiagram
  requirement Login {
    id: 1
    text: Validate users
    risk: low
    verifymethod: test
  }`,
			},
			{
				name: "Architecture",
				purpose: "Connect services by their left, right, top or bottom ports.",
				source: `architecture-beta
  service api(server)[API]
  service db(database)[Data]
  api:R -- L:db`,
			},
			{
				name: "Block",
				purpose: "Place labeled blocks in a grid with a chosen column count.",
				source: `block-beta
  columns 2
  A["Running"] B["Waiting"]`,
			},
			{
				name: "Packet",
				purpose: "Describe a packet layout using inclusive bit ranges.",
				source: `packet-beta
  0-7: "Header"
  8-31: "Data"`,
			},
			{
				name: "Git history",
				purpose: "Trace commits, branches and merges.",
				source: `gitGraph
  commit
  branch demo
  commit
  checkout main
  merge demo`,
			},
		],
	},
	{
		title: "C4 architecture",
		examples: [
			{
				name: "System context",
				purpose: "Show a system and its users.",
				source: `C4Context
  Person(u, "Reader")
  System(s, "Library")
  Rel(u, s, "Borrows books")`,
			},
			{
				name: "Container",
				purpose: "Show applications and data stores within a system.",
				source: `C4Container
  Container(ui, "Web app", "JS")
  Container(api, "API", "Node")
  Rel(ui, api, "Calls")`,
			},
			{
				name: "Component",
				purpose: "Zoom into the parts of a single container.",
				source: `C4Component
  Component(a, "Search", "JS")
  Component(b, "Index", "JS")
  Rel(a, b, "Reads")`,
			},
			{
				name: "Dynamic",
				purpose: "Trace interactions in execution order.",
				source: `C4Dynamic
  Person(u, "Reader")
  System(s, "Library")
  Rel(u, s, "Searches")`,
			},
			{
				name: "Deployment",
				purpose: "Place a running application on its host.",
				source: `C4Deployment
  Deployment_Node(n, "Host", "Linux") {
    Container(app, "API", "Node")
  }`,
			},
		],
	},
	{
		title: "Planning and organization",
		examples: [
			{
				name: "Gantt",
				purpose: "Schedule tasks with dates, durations and dependencies.",
				source: `gantt
  dateFormat YYYY-MM-DD
  Plan :a, 2026-01-01, 2d
  Build :after a, 3d`,
			},
			{
				name: "Timeline",
				purpose: "Associate events with dates or periods.",
				source: `timeline
  1969 : Moon landing
  1971 : First space station`,
			},
			{
				name: "Kanban",
				purpose: "Arrange cards under workflow columns using indentation.",
				source: `kanban
  todo[To do]
    a[Write]
  done[Done]
    b[Read]`,
			},
			{
				name: "Mind map",
				purpose: "Branch out from a central topic using indentation.",
				source: `mindmap
  root((Music))
    Rhythm
    Melody`,
			},
			{
				name: "Tree view",
				purpose: "Display a hierarchy such as a directory and its files.",
				source: `treeView-beta
  src
    index.js
    style.css`,
			},
			{
				name: "Wardley map",
				purpose:
					"Position components by visibility and evolution, then connect dependencies.",
				source: `wardley-beta
  anchor User [0.95, 0.4]
  component App [0.7, 0.6]
  User->App`,
			},
		],
	},
	{
		title: "Charts and sets",
		examples: [
			{
				name: "Pie",
				purpose: "Compare parts of a whole with positive values.",
				source: `pie
  "Water" : 70
  "Land" : 30`,
			},
			{
				name: "XY (bar and line)",
				purpose: "Plot bars, a line or both against the same categories.",
				source: `xychart-beta
  x-axis [Jan, Feb, Mar]
  bar [2, 5, 3]
  line [3, 4, 5]`,
			},
			{
				name: "Quadrant",
				purpose: "Position points using two coordinates between 0 and 1.",
				source: `quadrantChart
  x-axis Low --> High
  y-axis Slow --> Fast
  Train: [0.7, 0.8]`,
			},
			{
				name: "Sankey",
				purpose:
					"Show weighted flows. Each row gives the source, destination and amount.",
				source: `sankey-beta

Sun,Power,8
Power,Light,5
Power,Heat,3`,
			},
			{
				name: "Radar",
				purpose: "Compare several measures on radial axes.",
				source: `radar-beta
  axis a["Speed"], b["Size"], c["Cost"]
  curve p["Plan"]{3, 5, 2}`,
			},
			{
				name: "Treemap",
				purpose:
					"Size nested rectangles by value. Indent children under their parent.",
				source: `treemap-beta
  "Fruit"
    "Apples": 4
    "Pears": 2`,
			},
			{
				name: "Venn",
				purpose: "Show sets and their overlap.",
				source: `venn-beta
  set A
  set B
  union A,B`,
			},
		],
	},
	{
		title: "Railroad syntax diagrams",
		examples: [
			{
				name: "Railroad",
				purpose:
					"Draw a syntax rule using functions such as choice and terminal.",
				source: `railroad-beta
  bit = choice(terminal("0"), terminal("1"));`,
			},
			{
				name: "EBNF",
				purpose:
					"Express alternatives with a vertical bar in Extended Backus–Naur Form.",
				source: `railroad-ebnf-beta
  digit = "0" | "1" ;`,
			},
			{
				name: "ABNF",
				purpose:
					"Express alternatives with a slash in Augmented Backus–Naur Form.",
				source: `railroad-abnf-beta
  digit = "0" / "1";`,
			},
			{
				name: "PEG",
				purpose: "Define an ordered choice in a parsing expression grammar.",
				source: `railroad-peg-beta
  digit <- "0" / "1";`,
			},
		],
	},
	{
		title: "Pele only",
		examples: [
			{
				name: "Agent flow",
				purpose: "Connect stages in an agent workflow.",
				source: `agentflow-beta LR
  A[Plan] --> B[Act]`,
			},
			{
				name: "Use case",
				purpose: "Connect an actor to a goal.",
				source: `usecase-beta
  actor Reader
  Reader --> Search`,
			},
		],
	},
	{
		title: "Engine information",
		examples: [
			{
				name: "Version",
				purpose: "Display the version of the active rendering engine.",
				source: `info`,
			},
		],
	},
];

export const diagramHelp = `
<article>
  <p>Open a diagram to see a complete example. Copy its source into the editor and select <strong>Run</strong>. The first line selects the diagram type. Keep the spelling, indentation and any <code>-beta</code> suffix shown.</p>
  <p><strong>Pele</strong> and <strong>Mermaid</strong> share 30 diagram families. Only Pele supports <code>agentflow-beta</code> and <code>usecase-beta</code> in this viewer. Switch engines with the toolbar button to compare layouts.</p>
  ${groups
		.map(
			({ title, examples }) => `
    <h3>${escapeHtml(title)}</h3>
    ${examples
			.map(
				({ name, purpose, source }) => `
      <details${name === "Flowchart" ? " open" : ""}>
        <summary><strong>${escapeHtml(name)}</strong> <code>${escapeHtml(source.split(/\s/)[0] ?? "")}</code></summary>
        <p>${escapeHtml(purpose)}</p>
        <pre><code>${escapeHtml(source)}</code></pre>
      </details>`,
			)
			.join("")}`,
		)
		.join("")}
</article>`;
