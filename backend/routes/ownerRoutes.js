const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  getOwnerDashboard,
  getUsersWhoRatedOwnerStore,
} = require("../controllers/ownerController");

router.get(
  "/dashboard",
  verifyToken,
  authorizeRoles("OWNER"),
  getOwnerDashboard,
);

router.get(
  "/ratings/users",
  verifyToken,
  authorizeRoles("OWNER"),
  getUsersWhoRatedOwnerStore,
);

module.exports = router;
