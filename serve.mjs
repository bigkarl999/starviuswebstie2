// Tiny local preview server for ./dist with clean URLs: node serve.mjs
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join } from 'node:path';
const T = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml' };
const port = process.env.PORT || 3000;
createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const tries = [join('dist', p), join('dist', p, 'index.html')];
  for (const f of tries) { try { if ((await stat(f)).isFile()) { res.writeHead(200, { 'Content-Type': T[extname(f)] || 'application/octet-stream' }); return res.end(await readFile(f)); } } catch {} }
  res.writeHead(404, { 'Content-Type': T['.html'] }); res.end(await readFile('dist/404.html'));
}).listen(port, () => console.log(`Preview → http://localhost:${port}`));
