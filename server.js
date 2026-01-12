const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

// Store submissions in memory
let submissions = [];

app.use(express.json());

// Endpoint for Roblox to POST data
app.post("/playerJoin", (req, res) => {
  const { UserId, Username, DisplayName } = req.body;
  submissions.push({ UserId, Username, DisplayName });
  console.log("New submission:", req.body);
  res.send("Received!");
});

// Webpage to show submissions as plain text
app.get("/", (req, res) => {
  let html = "<h2>Player Submissions</h2><ul>";
  submissions.forEach(s => {
    html += `<li>UserId: ${s.UserId}, Username: ${s.Username}, DisplayName: ${s.DisplayName}</li>`;
  });
  html += "</ul>";
  res.send(html);
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
