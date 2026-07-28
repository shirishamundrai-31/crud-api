const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.json({
    message: "Hello, World!"
  });
});

app.get("/about", (req, res) => {
  res.json({
    name: "Shirisha",
    role: "AI Engineering Student"
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});