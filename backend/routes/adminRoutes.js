const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  getAdminDashboard,
  getAllUsers,
  getAllStores,
} = require("../controllers/adminController");

router.get(
  "/dashboard",
  verifyToken,
  authorizeRoles("ADMIN"),
  getAdminDashboard,
);

router.get("/users", verifyToken, authorizeRoles("ADMIN"), getAllUsers);

router.get("/stores", verifyToken, authorizeRoles("ADMIN"), getAllStores);

module.exports = router;
