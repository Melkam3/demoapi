const express = require("express");

const app = express();

const PORT = process.env.PORT || 5000;


app.get("/", (req, res) => {
 res.send("Version 2 deployed successfully 🔥");
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});