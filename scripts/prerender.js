/**
 * Post-build pre-render.
 *
 * Renders <App /> to static HTML with react-dom/server and injects it into
 * build/index.html, so visitors and search engines get the full page before any
 * JavaScript runs (much faster Largest Contentful Paint). src/index.js then
 * hydrates this markup instead of rendering from scratch.
 *
 * Runs automatically after `npm run build` (the "postbuild" npm script), so it
 * also works on Netlify. Uses the Babel setup that ships with react-scripts.
 */
process.env.NODE_ENV = "test"; // React dev build + babel-preset-react-app test mode (Node, CommonJS)
process.env.BABEL_ENV = "test";

const fs = require("fs");
const path = require("path");
const Module = require("module");
const babel = require("@babel/core");

const root = path.resolve(__dirname, "..");
const srcDir = path.join(root, "src");
const htmlPath = path.join(root, "build", "index.html");

// Compile src/*.js(x) on the fly; ignore CSS imports.
const compile = (mod, filename) => {
  const { code } = babel.transformFileSync(filename, {
    babelrc: false,
    configFile: false,
    presets: [[require.resolve("babel-preset-react-app"), { runtime: "automatic" }]],
  });
  mod._compile(code, filename);
};
const defaultJs = Module._extensions[".js"];
Module._extensions[".js"] = (mod, filename) =>
  filename.startsWith(srcDir) ? compile(mod, filename) : defaultJs(mod, filename);
Module._extensions[".jsx"] = compile;
Module._extensions[".css"] = () => {};

const React = require("react");
const { renderToString } = require("react-dom/server");
const App = require(path.join(srcDir, "App.jsx")).default;

const markup = renderToString(React.createElement(React.StrictMode, null, React.createElement(App)));

let html = fs.readFileSync(htmlPath, "utf8");
const re = /<div id="root">[\s\S]*?<\/noscript>\s*<\/div>/;
if (!re.test(html)) {
  console.error("prerender: could not find the #root placeholder in build/index.html");
  process.exit(1);
}
html = html.replace(re, () => `<div id="root">${markup}</div>`);
fs.writeFileSync(htmlPath, html);
console.log(`prerender: injected ${(markup.length / 1024).toFixed(1)} KB of HTML into build/index.html`);
