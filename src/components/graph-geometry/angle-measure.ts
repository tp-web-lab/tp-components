/** @module components/graph-geometry/angle-measure */
type Vector = { x: number; y: number };

/** Measures the signed shorter turn between two nonzero arms in their coordinate system. */
export function measureAngleArms(from: Vector, to: Vector) {
	const sweep = Math.atan2(
		from.x * to.y - from.y * to.x,
		from.x * to.x + from.y * to.y,
	);
	const degrees = (Math.abs(sweep) * 180) / Math.PI;
	return {
		start: Math.atan2(from.y, from.x),
		sweep,
		degrees,
		right: Math.abs(degrees - 90) < 1e-7,
	};
}

/** Draws an angle at an SVG vertex using screen-space radians. */
export function angleMarkPath(
	vertex: Vector,
	start: number,
	sweep: number,
	right: boolean,
	radius: number,
) {
	const ax = vertex.x + radius * Math.cos(start);
	const ay = vertex.y + radius * Math.sin(start);
	const bx = vertex.x + radius * Math.cos(start + sweep);
	const by = vertex.y + radius * Math.sin(start + sweep);
	return right
		? `M ${ax} ${ay} L ${ax + bx - vertex.x} ${ay + by - vertex.y} L ${bx} ${by}`
		: `M ${ax} ${ay} A ${radius} ${radius} 0 0 ${sweep > 0 ? 1 : 0} ${bx} ${by}`;
}
