const express = require("express");
const _ = require("lodash");
const config = require("./config");

const app = express();
app.use(express.json());

app.get("/", (_req, res) => res.json({ status: "ok" }));

// Intentionally unsafe: merges user input with an old lodash
app.post("/settings", (req, res) => res.json(_.merge({}, req.body)));

app.listen(config.port, "127.0.0.1", () => console.log(`Listening on ${config.port}`));
