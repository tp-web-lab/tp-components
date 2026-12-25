/** @module utilities/command-drawer */
import { TpDrawer } from "../components/drawer/drawer.js";

export function commandDrawer(
	host: HTMLElement,
	label: string,
	content: HTMLElement,
) {
	const drawer = new TpDrawer();
	drawer.dataset.tpGenerated = "";
	drawer.setAttribute("label", label);
	drawer.setAttribute("placement", "end");
	drawer.setAttribute("width", `var(--${host.localName}-drawer-width)`);
	drawer.setContent(content);
	host.append(drawer);
	return drawer;
}
