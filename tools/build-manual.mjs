#!/usr/bin/env node
// Render documentation/manual.md into the page the app serves.
//
// The manual is kept in Markdown under documentation/: it reads well in the
// repository, it is
// reviewable in a diff, and it is the same text the app shows. This wraps it in
// the house page — the styles, the way back to the games, the footer — and
// gives the headings the ids the manual links to.
//
//   node tools/build-manual.js
//
// `npm run build` runs it before webpack, so the page the app serves is always
// the Markdown in the repository.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = join(HERE, '..');
const SRC = join(REPO, 'documentation', 'manual.md');
const OUT = join(REPO, 'src', 'static', 'manual.html');

const STYLE = `
  :root { --ink:#1b1b1b; --dim:#6b6b6b; --line:#e2e2e2; --amber:#b8860b; --bg:#fbfaf7; }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--bg); color:var(--ink);
         font:16px/1.6 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
  .wrap { max-width: 820px; margin: 0 auto; padding: 32px 22px 80px; }
  h1 { font-size: 30px; margin: 0 0 4px; letter-spacing: -.01em; }
  h2 { font-size: 21px; margin: 40px 0 8px; padding-top: 18px; border-top: 1px solid var(--line); }
  h3 { font-size: 16px; margin: 22px 0 4px; }
  p, li { color: #262626; }
  code, kbd { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
              font-size: .88em; background: #f1efe9; border: 1px solid var(--line);
              border-radius: 4px; padding: 1px 5px; }
  kbd { background:#fff; border-bottom-width:2px; }
  code { font-weight: 600; }
  table { border-collapse: collapse; width: 100%; margin: 12px 0; font-size: 15px; }
  th, td { text-align: left; padding: 7px 10px; border-bottom: 1px solid var(--line); vertical-align: top; }
  th { background: #f4f2ec; font-weight: 600; }
  blockquote { background: #fff8e6; border: 1px solid #f0e0b0; border-left: 4px solid var(--amber);
               border-radius: 6px; padding: 10px 14px; margin: 16px 0; }
  blockquote p { margin: 0; }
  blockquote p + p { margin-top: 8px; }
  .swatch { display:inline-block; width:11px; height:11px; border-radius:3px; margin-right:6px;
            vertical-align: baseline; border:1px solid rgba(0,0,0,.15); }
  .top { display:flex; justify-content:space-between; align-items:baseline; gap:16px; flex-wrap:wrap; }
  .top a { color: var(--amber); }
  ol, ul { padding-left: 22px; }
  li { margin: 4px 0; }
  footer { margin-top: 48px; padding-top: 14px; border-top: 1px solid var(--line); color: var(--dim); font-size: 14px; }
`;

// The heading ids the manual links to, from the heading text.
function slug(text) {
	return text.toLowerCase().replace(/<[^>]+>/g, '')
		.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

const md = readFileSync(SRC, 'utf8');
let body = marked.parse(md, { gfm: true, mangle: false });

// The title is the page's own heading, so the body starts after it.
const title = (md.match(/^#\s+(.+)$/m) || [, 'Pi Connect'])[1].trim();
body = body.replace(/<h1[^>]*>[\s\S]*?<\/h1>/, '');
body = body.replace(/<h([23])>([\s\S]*?)<\/h\1>/g,
	(m, level, inner) => `<h${level} id="${slug(inner)}">${inner}</h${level}>`);

const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>${STYLE}</style>
</head>
<body>
<div class="wrap">

<div class="top">
  <h1>${title}</h1>
  <a href="./">&larr; back to the games</a>
</div>
${body.trim()}
<footer>This page is rendered from <code>docs/manual.md</code> in the repository.</footer>
</div>
</body>
</html>
`;

writeFileSync(OUT, page);
console.log(`manual: ${SRC} -> ${OUT} (${page.length} bytes)`);
