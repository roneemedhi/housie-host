import assert from "node:assert";
// WCAG AA contrast for the semantic text pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#2a1454", "#fff7ed"],
  ["#2a1454", "#ffffff"],
  ["#4c3a75", "#fff7ed"],
  ["#4c3a75", "#ffffff"],
  ["#92400e", "#fff7ed"],
  ["#92400e", "#fef3c7"],
  ["#7c2d12", "#fef3c7"],
  ["#2a1454", "#ede9fe"],
  ["#fff7ed", "#1d0f3d"],
  ["#fff7ed", "#2a1854"],
  ["#d9ceff", "#1d0f3d"],
  ["#d9ceff", "#2a1854"],
  ["#ffd166", "#1d0f3d"],
  ["#ffd166", "#2a1854"],
  ["#ffffff", "#382266"],
  ["#201005", "#ffd166"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("housie-host theme contrast tests passed");
