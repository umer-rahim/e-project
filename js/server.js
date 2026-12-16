const express = require("express");
const fs = require("fs/promises");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, "..");

const DATA_DIR = path.join(ROOT, "data");
const DATA_FILE = path.join(DATA_DIR, "submissions.json");

app.disable("x-powered-by");
app.use(express.json({ limit: "1mb" }));

app.use("/css", express.static(path.join(ROOT, "css"), { dotfiles: "deny" }));
app.use("/aimages", express.static(path.join(ROOT, "aimages"), { dotfiles: "deny" }));
app.get("/", (req, res) => res.sendFile(path.join(ROOT, "index.html")));
app.get("/index.html", (req, res) => res.sendFile(path.join(ROOT, "index.html")));
app.get("/js/script.js", (req, res) => res.sendFile(path.join(ROOT, "js", "script.js")));
app.get("/js/effects.js", (req, res) => res.sendFile(path.join(ROOT, "js", "effects.js")));

app.post("/api/submissions", async (req, res) => {
  try {
    const data = req.body;
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return res.status(400).json({ error: "Invalid submission data." });
    }

    await fs.mkdir(DATA_DIR, { recursive: true });
    let submissions = [];
    try {
      const current = await fs.readFile(DATA_FILE, "utf8");
      submissions = JSON.parse(current || "[]");
      if (!Array.isArray(submissions)) submissions = [];
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }

    submissions.push({ ...data, submittedAt: new Date().toISOString() });
    await fs.writeFile(DATA_FILE, JSON.stringify(submissions, null, 2) + "\n", "utf8");
    res.status(201).json({ success: true });
  } catch (error) {
    console.error("Unable to save submission:", error);
    res.status(500).json({ error: "Unable to save submission." });
  }
});

app.use((req, res) => res.status(404).send("Not found"));

app.listen(PORT, () => console.log(`Alpine Ascents: http://localhost:${PORT}`));
