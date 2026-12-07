import fs from 'node:fs';
import path from 'node:path';

// .env faylini o'qish (bulutda muhit o'zgaruvchilari allaqachon bor bo'ladi)
export function loadEnv() {
  const p = path.resolve('.env');
  if (fs.existsSync(p)) {
    for (const line of fs.readFileSync(p, 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
    }
  }
  return process.env;
}

export function need(name) {
  const v = process.env[name];
  if (!v) { console.error(`XATO: ${name} topilmadi (.env yoki muhit o'zgaruvchisi).`); process.exit(1); }
  return v;
}

export const graph = () => `https://graph.instagram.com/${process.env.GRAPH_VERSION || 'v23.0'}`;

export async function api(method, url, params = {}) {
  const token = need('IG_ACCESS_TOKEN');
  const u = new URL(url);
  const body = new URLSearchParams({ ...params, access_token: token });
  let res;
  if (method === 'GET') {
    for (const [k, v] of body) u.searchParams.set(k, v);
    res = await fetch(u);
  } else {
    res = await fetch(u, { method, body });
  }
  const json = await res.json();
  if (!res.ok || json.error) {
    const e = json.error || {};
    throw new Error(`API xatosi ${res.status}: ${e.message || JSON.stringify(json)}`);
  }
  return json;
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
