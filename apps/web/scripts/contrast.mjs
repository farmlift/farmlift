/**
 * WCAG contrast ratio calculator.
 * Implements the ratio directly with no external dependencies.
 *
 * Algorithm (WCAG 2.1):
 * 1. Convert sRGB channel to linear: c <= 0.03928 ? c/12.92 : ((c+0.055)/1.055)^2.4
 * 2. Relative luminance: L = 0.2126*R + 0.7152*G + 0.0722*B
 * 3. Contrast ratio = (L1 + 0.05) / (L2 + 0.05), L1 = lighter
 */

function hexToRgb(hex) {
  const h = hex.replace("#", "");
  const bigint = parseInt(h, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return { r, g, b };
}

function toLinear(c) {
  c = c / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function relativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const lr = toLinear(r);
  const lg = toLinear(g);
  const lb = toLinear(b);
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
}

function contrastRatio(hex1, hex2) {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const tokens = {
  forest: "#174D35",
  agri: "#438653",
  greenlight: "#52B788",
  warmcream: "#F7F5EC",
  cream: "#F1E8D8",
  gold: "#C5A45A",
  golddark: "#8E7446",
  textdark: "#223023",
  textmuted: "#5A6B5E",
  border: "#D9D4C7",
  white: "#FFFFFF",
};

// [foreground, background, minimumRatio, description]
const pairs = [
  ["forest", "warmcream", 4.5, "forest text on warmcream bg (normal text)"],
  ["forest", "white", 4.5, "forest text on white bg (normal text)"],
  ["textdark", "warmcream", 4.5, "textdark text on warmcream bg (normal text)"],
  ["textdark", "white", 4.5, "textdark text on white bg (normal text)"],
  ["white", "forest", 4.5, "white text on forest bg (Notice integrity title)"],
  ["textmuted", "warmcream", 4.5, "textmuted text on warmcream bg (normal text)"],
  ["greenlight", "forest", 3.0, "greenlight text on forest bg (UI component / large text)"],
];

console.log("WCAG Contrast Ratio Audit");
console.log("=========================");
console.log(
  `${"Pair".padEnd(30)} ${"Ratio".padEnd(10)} ${"Min".padEnd(8)} Result`
);
console.log("-".repeat(60));

let allPass = true;
for (const [fg, bg, min, desc] of pairs) {
  const ratio = contrastRatio(tokens[fg], tokens[bg]);
  const pass = ratio >= min;
  if (!pass) allPass = false;
  console.log(
    `${desc.padEnd(30)} ${ratio.toFixed(2).padEnd(10)} ${min
      .toFixed(1)
      .padEnd(8)} ${pass ? "PASS" : "FAIL"}`
  );
}

console.log("-".repeat(60));
console.log(allPass ? "ALL PASS" : "SOME FAILURES — review needed");
process.exit(allPass ? 0 : 1);
