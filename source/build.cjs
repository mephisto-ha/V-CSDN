// 构建：node build.cjs [输出文件]。只依赖 esbuild。图片、React、Three.js 留在 index.html 里，这里只替换代码、样式和内容。
const path = require("node:path"), fs = require("node:fs"), zlib = require("node:zlib");
let es;
for (const p of ["esbuild", process.env.ESBUILD]) { try { if (p) { es = require(p); break; } } catch { /* 换下一个 */ } }
if (!es) { console.error("没有找到 esbuild。先在本目录运行 npm install。"); process.exit(1); }
const root = path.dirname(__dirname), out = path.resolve(process.argv[2] || path.join(root, "index.html"));
const read = (n) => fs.readFileSync(path.join(__dirname, n), "utf8");
const js = es.buildSync({ entryPoints: [path.join(__dirname, "main.jsx")], bundle: true, write: false, charset: "utf8", globalName: "Editorial", minify: true }).outputFiles[0].text;
const base = es.transformSync(read("base.js"), { minify: true, charset: "utf8" }).code;
const css = es.transformSync(read("site.css") + read("site2.css") + read("inside8.css"), { loader: "css", minify: true, charset: "utf8" }).code;
const baseCss = es.transformSync(read("base.css"), { loader: "css", minify: true, charset: "utf8" }).code;
const safe = (s) => s.replace(/<\/(script)/gi, "<\\/$1");
let html = fs.readFileSync(path.join(root, "index.html"), "utf8");
function put(start, end, content) {
  const a = html.indexOf(start), b = html.indexOf(end, a + start.length);
  if (a < 0 || b < 0) throw Error("找不到位置 " + start);
  html = html.slice(0, a + start.length) + content + html.slice(b);
}
put("<!--base-css-->", "<!--end-base-css-->", `<style>${baseCss}</style>`);
put("<!--editor-css-->", "<!--end-css-->", `<style>${css}</style>`);
put("<!--editor-js-->", "<!--end-js-->", `<script>\n${safe(js)}\n</script>`);
put('id="zip">', "</script>", zlib.gzipSync(JSON.stringify(JSON.parse(read("courses.json"))), { level: 9 }).toString("base64"));
put("<!--base-js-->", "<!--end-base-js-->", `<script>${safe(base)}</script>`);
fs.writeFileSync(out, html);
console.log(path.relative(process.cwd(), out), (html.length / 1e6).toFixed(1) + " MB", "站内代码", (js.length / 1e3) | 0, "KB");
