import { Fragment, isValidElement, type ReactNode } from "react";

const NAMES: Record<string, string> = {
  className: "class", fillRule: "fill-rule", strokeWidth: "stroke-width", strokeLinecap: "stroke-linecap",
  strokeLinejoin: "stroke-linejoin", strokeDasharray: "stroke-dasharray",
};
const escape = (value: unknown) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Turns a drawing made of components into the text of an SVG file. */
export function svgString(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (Array.isArray(node)) return node.map(svgString).join("");
  if (!isValidElement<{ children?: ReactNode }>(node)) return escape(node);

  const { type, props } = node;
  if (type === Fragment) return svgString(props.children);
  if (typeof type === "function") return svgString((type as (props: object) => ReactNode)(props));

  const attributes = Object.entries(props)
    .filter(([name, value]) => name !== "children" && value !== undefined && value !== null && value !== false)
    .map(([name, value]) => ` ${NAMES[name] ?? name}="${escape(value)}"`)
    .join("");
  return `<${type}${attributes}>${svgString(props.children)}</${type}>`;
}

/** The same drawing as an address that an <img> can use. */
export const svgDataUrl = (node: ReactNode) => `data:image/svg+xml;base64,${Buffer.from(svgString(node)).toString("base64")}`;
