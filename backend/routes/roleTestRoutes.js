const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const authorizeRoles = require("../middleware/roleMiddleware");

router.get("/admin", verifyToken, authorizeRoles("ADMIN"), (req, res) => {
  res.json({
    message: "Welcome Admin",
  });
});

router.get("/user", verifyToken, authorizeRoles("USER"), (req, res) => {
  res.json({
    message: "Welcome User",
  });
});

router.get("/owner", verifyToken, authorizeRoles("OWNER"), (req, res) => {
  res.json({
    message: "Welcome Store Owner",
  });
});

module.exports = router;
