const crypto = require("crypto");
const { all } = require("../lib/db");

const safeEq = (a, b) => {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};
// Stops spreadsheet formula injection (=, +, -, @) and quotes the value.
const q = (v) => {
  let s = String(v == null ? "" : v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
};

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const key = req.headers["x-admin-key"] || "";
  if (!process.env.ADMIN_KEY) return res.status(500).json({ error: "ADMIN_KEY is not set on the server." });
  if (!key || !safeEq(key, process.env.ADMIN_KEY)) return res.status(401).json({ error: "Wrong admin key." });
  try {
    const rows = (await all()).reverse();
    const out = [["No.", "Name", "Enrollment", "Year", "Class", "Section", "Preferred date", "Reason", "Signed on"].map(q).join(",")];
    rows.forEach((r, i) =>
      out.push([i + 1, r.name, r.enroll, r.year, r.cls, r.sec, r.pref, r.why, new Date(r.at).toISOString()].map(q).join(","))
    );
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", 'attachment; filename="soft-skills-petition.csv"');
    return res.status(200).send("\ufeff" + out.join("\r\n"));
  } catch (e) {
    return res.status(500).json({ error: "Server error: " + e.message });
  }
};
