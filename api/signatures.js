const { cmd, all, HASH } = require("../lib/db");

const YEARS = ["1st", "2nd", "3rd", "4th"];
const SECTIONS = ["AI-A", "AI-B", "AI-C", "AI-D"];
const CLASS = "BTECH CSE (AI)";
const clean = (v, max) => String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, max);

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  try {
    if (req.method === "GET") {
      // Public list (the same fields shown on the page).
      const rows = await all();
      return res.status(200).json(rows.map((r) => ({
        name: r.name, enroll: r.enroll, year: r.year, cls: r.cls, sec: r.sec, at: r.at,
      })));
    }
    if (req.method === "POST") {
      const b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
      const d = {
        name: clean(b.name, 80),
        enroll: clean(b.enroll, 30).toUpperCase(),
        year: clean(b.year, 10),
        cls: CLASS,
        sec: clean(b.sec, 10).toUpperCase(),
        pref: clean(b.pref, 60),
        why: clean(b.why, 400),
        at: Date.now(),
      };
      if (!d.name || !d.enroll || !d.year || !d.sec)
        return res.status(400).json({ error: "Please fill in name, enrollment number, year and section." });
      if (!YEARS.includes(d.year) || !SECTIONS.includes(d.sec))
        return res.status(400).json({ error: "Invalid year or section." });
      const added = await cmd(["HSETNX", HASH, d.enroll, JSON.stringify(d)]);
      if (!added) return res.status(409).json({ error: "This enrollment number has already signed." });
      return res.status(201).json({ ok: true });
    }
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  } catch (e) {
    return res.status(500).json({ error: "Server error: " + e.message });
  }
};
