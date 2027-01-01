/**
 * Serves `out/` applying `_headers` the way Cloudflare does, so the tests also
 * prove the site works under its Content-Security-Policy.
 */
import { readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";

const root = path.resolve("out");
const port = Number(process.argv[2] ?? 4173);

const CONTENT_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".svg": "image/svg+xml",
  ".wasm": "application/wasm",
  ".woff2": "font/woff2",
  ".zip": "application/zip",
};

interface HeaderRule {
  readonly prefix: string;
  readonly headers: [string, string][];
}

function parseHeaderRules(source: string): HeaderRule[] {
  const rules: { prefix: string; headers: [string, string][] }[] = [];
  for (const line of source.split("\n")) {
    if (line.startsWith("#")) continue;
    if (line.startsWith("/")) {
      rules.push({ prefix: line.trim().replace(/\*$/, ""), headers: [] });
    } else if (line.trim()) {
      const separator = line.trim().startsWith("!") ? line.length : line.indexOf(":");
      rules
        .at(-1)
        ?.headers.push([
          line.slice(0, separator).trim(),
          line.slice(separator + 1).trim(),
        ]);
    }
  }
  return rules;
}

async function resolveFile(pathname: string): Promise<string | undefined> {
  const target = path.join(root, decodeURIComponent(pathname));
  if (target !== root && !target.startsWith(root + path.sep)) return undefined;
  const info = await stat(target).catch(() => undefined);
  if (info?.isDirectory()) return resolveFile(path.posix.join(pathname, "index.html"));
  return info ? target : undefined;
}

const rules = parseHeaderRules(await readFile(path.join(root, "_headers"), "utf8"));

createServer(async (request, response) => {
  const { pathname } = new URL(request.url ?? "/", "http://localhost");
  const file = await resolveFile(pathname);
  for (const rule of rules) {
    if (!pathname.startsWith(rule.prefix)) continue;
    for (const [name, value] of rule.headers) {
      // `! Name` drops what earlier rules added.
      if (name.startsWith("!")) response.removeHeader(name.slice(1).trim());
      else response.appendHeader(name, value);
    }
  }
  const served = file ?? path.join(root, "404.html");
  response.statusCode = file ? 200 : 404;
  response.setHeader(
    "Content-Type",
    CONTENT_TYPES[path.extname(served)] ?? "application/octet-stream",
  );
  response.end(await readFile(served));
}).listen(port);
