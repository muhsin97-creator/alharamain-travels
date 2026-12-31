type Node = { type: string; tagName?: string; value?: string; properties?: Record<string, unknown>; children?: Node[] };

const find = (node: Node, tag: string): Node[] =>
  (node.children ?? []).flatMap((c) => (c.tagName === tag ? [c] : find(c, tag)));
const words = (node: Node): string => node.value ?? (node.children ?? []).map(words).join("");

/** Gives every table cell its column's name, which phones show above it (see `.prose-ah table` in globals.css). */
export function tableLabels() {
  return (tree: Node) => {
    for (const table of find(tree, "table")) {
      const names = find(table, "th").map(words);
      for (const row of find(table, "tr")) {
        find(row, "td").forEach((cell, i) => {
          if (names[i]) cell.properties = { ...cell.properties, "data-label": names[i] };
        });
      }
    }
  };
}
