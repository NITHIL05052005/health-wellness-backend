const express = require("express");
const router = express.Router();

// Example route (you can add real logic later)
router.get("/", (req, res) => {
  res.json({ message: "User route working" });
});

// VERY IMPORTANT ↓↓↓
module.exports = router;
