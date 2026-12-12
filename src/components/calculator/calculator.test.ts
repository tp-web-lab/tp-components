import { afterEach, expect, it, vi } from "vitest";
import { TpCalculator } from "./calculator.js";
import { calculate } from "./calculator-engine.js";

afterEach(() => {
	document.body.replaceChildren();
	vi.restoreAllMocks();
});
it.each([
	["2+3*4", 14],
	["(2+3)*4", 20],
	["-2^2", -4],
	["2^-3", 0.125],
	["2^3^2", 512],
	["200*15%", 30],
	["5!", 120],
	["0!", 1],
	["1/4", 0.25],
	["sqrt(81)", 9],
	["sqrt(27,3)", 3],
	["sqrt(-8,3)", -2],
	["ln(e)", 1],
	["log(1000)", 3],
	["exp(0)", 1],
	["10^3", 1000],
	["sin(30)", 0.5],
	["cos(60)", 0.5],
	["tan(45)", 1],
	["sinh(0)", 0],
	["cosh(0)", 1],
	["tanh(0)", 0],
	["1e-3+2", 2.001],
	["2×3−4÷2", 4],
] as const)("evaluates %s", (expression, result) =>
	expect(calculate(expression)).toBeCloseTo(result, 12),
);
it("uses radians only for trigonometric functions and returns random numbers", () => {
	expect(calculate("sin(pi/2)", false)).toBeCloseTo(1);
	expect(calculate("sinh(1)", false)).toBe(calculate("sinh(1)", true));
	vi.spyOn(Math, "random").mockReturnValue(0.42);
	expect(calculate("rand()")).toBe(0.42);
});
it.each([
	"1/0",
	"sqrt(-1)",
	"sqrt(2,0)",
	"ln(0)",
	"log(-2)",
	"tan(90)",
	"171!",
	"(-1)!",
	"1.5!",
	"2+",
	"sin()",
	"sin(1,2)",
	"window.alert(1)",
	"2pi",
	"1..2",
])("rejects %s", (expression) => expect(() => calculate(expression)).toThrow());
it("supports keypad editing, functions, errors, modes and dynamic orientation", async () => {
	const game = new TpCalculator();
	document.body.append(game);
	await vi.waitFor(() =>
		expect(game.querySelectorAll("button").length).toBeGreaterThan(0),
	);
	const field = game.querySelector("tp-textfield");
	if (!field) throw new Error("Missing field");
	const press = (label: string) => {
		const button = [...game.querySelectorAll("tp-button")].find(
			(b) => b.textContent === label,
		);
		if (!button) throw new Error(label);
		button.click();
	};
	press("9");
	press("√x");
	press("=");
	expect(field.value).toBe("3");
	press("+");
	press("2");
	press("=");
	expect(field.value).toBe("5");
	press("AC");
	press("2");
	press("7");
	press("ʸ√x");
	press("3");
	press("=");
	expect(Number(field.value)).toBeCloseTo(3);
	press("AC");
	press("1");
	press("/");
	press("0");
	press("=");
	expect(field.value).toBe("1/0");
	expect(game.querySelector('[role="status"]')?.textContent).toContain("zero");
	press("AC");
	press("3");
	press("0");
	press("sin");
	press("=");
	expect(Number(field.value)).toBeCloseTo(0.5);
	press("Deg");
	expect(
		[...game.querySelectorAll("button")].some(
			(b) => b.textContent?.trim() === "Rad",
		),
	).toBe(true);
	press("AC");
	press("π");
	press("/");
	press("2");
	press("sin");
	press("=");
	expect(Number(field.value)).toBeCloseTo(1);
	game.orientation = "vertical";
	expect(game.dataset.orientation).toBe("vertical");
	expect(field.value).toBe("1");
	game.remove();
	document.body.append(game);
	expect(field.value).toBe("1");
	expect(game.querySelectorAll("tp-textfield")).toHaveLength(1);
});
it("accepts typed expressions and emits results without submitting a form", () => {
	const game = new TpCalculator();
	document.body.append(game);
	const field = game.querySelector("tp-textfield");
	if (!field) throw new Error("Missing field");
	field.value = "2+3*4";
	const listener = vi.fn();
	game.addEventListener("tp-calculator-result", listener);
	field.dispatchEvent(
		new KeyboardEvent("keydown", {
			key: "Enter",
			bubbles: true,
			cancelable: true,
		}),
	);
	expect(field.value).toBe("14");
	expect(listener.mock.calls[0]?.[0].detail).toEqual({
		expression: "2+3*4",
		result: 14,
	});
	field.dispatchEvent(
		new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
	);
	expect(field.value).toBe("");
});

it("toggles orientation from the header and keeps the calculation", () => {
	const game = new TpCalculator();
	document.body.append(game);
	const toggle = game.querySelector("tp-icon-button");
	const field = game.querySelector("tp-textfield");
	if (!toggle || !field) throw new Error("Missing controls");
	field.value = "123+4";
	expect(toggle.getAttribute("label")).toBe("Switch to vertical orientation");
	toggle.click();
	expect(game.getAttribute("orientation")).toBe("vertical");
	expect(toggle.getAttribute("name")).toBe("arrow-expand-horizontal");
	expect(field.value).toBe("123+4");
	toggle.click();
	expect(game.orientation).toBe("horizontal");
	game.orientation = "vertical";
	expect(toggle.getAttribute("label")).toBe("Switch to horizontal orientation");
	game.removeAttribute("orientation");
	expect(toggle.getAttribute("label")).toBe("Switch to vertical orientation");
});

it.each([
	["asin(0.5)", 30, Math.PI / 6],
	["acos(0.5)", 60, Math.PI / 3],
	["atan(1)", 45, Math.PI / 4],
	["asin(-1)", -90, -Math.PI / 2],
	["acos(-1)", 180, Math.PI],
	["atan(-1)", -45, -Math.PI / 4],
	["asin(1)", 90, Math.PI / 2],
	["acos(1)", 0, 0],
] as const)(
	"evaluates %s in both angle modes",
	(expression, degrees, radians) => {
		expect(calculate(expression)).toBeCloseTo(degrees, 12);
		expect(calculate(expression, false)).toBeCloseTo(radians, 12);
	},
);
it.each([
	"asin(1.01)",
	"asin(-1.01)",
	"acos(1.01)",
	"acos(-1.01)",
	"atan()",
	"asin(0,1)",
])("rejects invalid inverse function input %s", (expression) => {
	expect(() => calculate(expression)).toThrow();
});
it.each(["asin", "acos", "atan", "asinh", "acosh", "atanh"] as const)(
	"provides matching Inv + %s keypad and public actions",
	async (name) => {
		const calculator = new TpCalculator();
		document.body.append(calculator);
		await vi.waitFor(() =>
			expect(calculator.querySelectorAll("button").length).toBeGreaterThan(0),
		);
		const field = calculator.querySelector("tp-textfield");
		if (!field) throw new Error("Missing expression field");
		const key = [...calculator.querySelectorAll("tp-button")].find(
			(button) => button.textContent === name.slice(1),
		);
		if (!key) throw new Error(`Missing ${name.slice(1)} button`);
		const inv = [...calculator.querySelectorAll("tp-button")].find(
			(button) => button.textContent === "Inv",
		);
		if (!inv) throw new Error("Missing Inv button");
		expect(
			[...calculator.querySelectorAll("tp-button")].some(
				(button) => button.textContent === name,
			),
		).toBe(false);
		const argument = name === "acosh" ? "2" : "0.5";
		calculator.insert(argument);
		inv.click();
		expect(inv.querySelector("button")?.getAttribute("aria-pressed")).toBe(
			"true",
		);
		key.click();
		expect(inv.querySelector("button")?.getAttribute("aria-pressed")).toBe(
			"false",
		);
		expect(field.value).toBe(`${name}(${argument})`);
		calculator.equals();
		expect(Number(field.value)).toBeCloseTo(calculate(`${name}(${argument})`));
		calculator.clear();
		calculator.insert(argument);
		calculator.applyFunction(name);
		expect(field.value).toBe(`${name}(${argument})`);
		calculator.toggleAngleUnit();
		calculator.equals();
		expect(Number(field.value)).toBeCloseTo(
			calculate(`${name}(${argument})`, false),
		);
	},
);

it.each([
	["asinh(0)", 0],
	["asinh(1)", Math.log(1 + Math.SQRT2)],
	["asinh(-1)", -Math.log(1 + Math.SQRT2)],
	["acosh(1)", 0],
	["acosh(2)", Math.log(2 + Math.sqrt(3))],
	["atanh(0)", 0],
	["atanh(0.5)", Math.log(3) / 2],
	["atanh(-0.5)", -Math.log(3) / 2],
	["asinh(1e300)", Math.log(2) + 300 * Math.LN10],
	["acosh(1e300)", Math.log(2) + 300 * Math.LN10],
] as const)(
	"evaluates %s independently of the angle mode",
	(expression, expected) => {
		expect(calculate(expression)).toBeCloseTo(expected, 12);
		expect(calculate(expression, false)).toBe(calculate(expression, true));
	},
);
it.each([
	"acosh(0.999)",
	"acosh(-1)",
	"atanh(-1)",
	"atanh(1)",
	"atanh(2)",
	"asinh()",
	"acosh(1,2)",
	"atanh()",
])("rejects invalid inverse hyperbolic input %s", (expression) => {
	expect(() => calculate(expression)).toThrow();
});

it("uses Inv once and allows cancellation without changing the expression", () => {
	const calculator = new TpCalculator();
	document.body.append(calculator);
	const field = calculator.querySelector("tp-textfield");
	if (!field) throw new Error("Missing expression field");
	calculator.insert("0.5");
	calculator.toggleInverse();
	expect(field.value).toBe("0.5");
	calculator.applyFunction("sin");
	expect(field.value).toBe("asin(0.5)");
	calculator.applyFunction("sin");
	expect(field.value).toBe("sin(asin(0.5))");
	calculator.toggleInverse();
	calculator.toggleInverse();
	calculator.applyFunction("cos");
	expect(field.value).toBe("cos(sin(asin(0.5)))");
	calculator.toggleInverse();
	calculator.clear();
	calculator.insert("0.5");
	calculator.applyFunction("tan");
	expect(field.value).toBe("tan(0.5)");
});
it("keeps Inv armed while editing an argument and applies it to the selection", () => {
	const calculator = new TpCalculator();
	document.body.append(calculator);
	const field = calculator.querySelector("tp-textfield");
	const input = field?.querySelector("input");
	if (!field || !input) throw new Error("Missing expression input");
	calculator.toggleInverse();
	calculator.insert("2+0.5");
	input.setSelectionRange(2, 5);
	field.dispatchEvent(new Event("keyup"));
	calculator.applyFunction("sinh");
	expect(field.value).toBe("2+asinh(0.5)");
	expect(document.activeElement).toBe(input);
});

it.each([
	["ceil", 2.3, 3],
	["ceil", -2.3, -2],
	["floor", 2.3, 2],
	["floor", -2.3, -3],
	["round", 2.5, 3],
	["round", -2.5, -2],
] as const)(
	"supports %s(%s) through expressions, the keypad and the API",
	async (name, value, expected) => {
		expect(calculate(`${name}(${value})`)).toBe(expected);
		expect(calculate(`${name}(${value})`, false)).toBe(expected);
		const calculator = new TpCalculator();
		document.body.append(calculator);
		await vi.waitFor(() =>
			expect(calculator.querySelectorAll("button").length).toBeGreaterThan(0),
		);
		const field = calculator.querySelector("tp-textfield");
		const key = [...calculator.querySelectorAll("tp-button")].find(
			(button) => button.textContent === name,
		);
		if (!field || !key) throw new Error("Missing calculator controls");
		calculator.insert(String(value));
		key.click();
		calculator.equals();
		expect(Number(field.value)).toBe(expected);
		calculator.clear();
		calculator.insert(String(value));
		calculator.applyFunction(name);
		calculator.equals();
		expect(Number(field.value)).toBe(expected);
	},
);
it.each(["ceil()", "floor(1,2)", "round()"])(
	"rejects incorrect rounding arguments in %s",
	(expression) => {
		expect(() => calculate(expression)).toThrow();
	},
);
