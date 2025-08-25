const express = require("express");
const router = express.Router();
const { verifyToken } = require("../utility/auth"); // destructure verifyToken

router.get("/data", verifyToken, (req, res) => {
  res.json({ message: "This is protected data", userId: req.user.userId });
});

module.exports = router;
