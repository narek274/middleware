const express = require("express");
const { readDb } = require("./middleware/readDB/readDB");
const { createPath } = require("./helpers/createPath");
const { readHtml } = require("./middleware/readHtml/readHtml");
const app = express();
const fs = require("fs").promises;
const port = 3000;

app.get("/", readHtml, async (req, res) => {
  const html = await fs.readFile(createPath("html", "index.html"), "utf8");

  res.send(html);
});

app.get("/api/users", [readDb, readHtml], async (req, res) => {
  const data = await fs.readFile(createPath("db", "users.json"));
  res.json(JSON.parse(data));
});

app.get("/api/users/:id", readHtml, async (req, res) => {
  const data = await fs.readFile(createPath("db", "users.json"));
  const users = JSON.parse(data);
  const { id } = req.params;
  const user = users.find((user) => user.id == id);
  res.json(user);
});
app.use((req, res) => res.send("<h1>Error</h1>"));

app.listen(port, () => console.log(`Example app listening on port ${port}!`));
