// Tiny Upstash Redis REST client (no npm packages needed).
const URL_ = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

async function cmd(args) {
  if (!URL_ || !TOKEN) throw new Error("Database is not connected (missing Upstash/KV env vars).");
  const r = await fetch(URL_, {
    method: "POST",
    headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify(args),
  });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}

const HASH = "petition:signatures";

async function all() {
  const flat = (await cmd(["HGETALL", HASH])) || [];
  const rows = [];
  for (let i = 1; i < flat.length; i += 2) {
    try { rows.push(JSON.parse(flat[i])); } catch (e) {}
  }
  return rows.sort((a, b) => b.at - a.at);
}

module.exports = { cmd, all, HASH };
