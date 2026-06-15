const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const authorizeRoles = require("../middleware/roleMiddleware");

const {
  addStore,
  getAllStores,
  getStoreById,
  getStoreRating,
  searchStores,
} = require("../controllers/storeController");

router.post("/", verifyToken, authorizeRoles("ADMIN"), addStore);
router.get("/", verifyToken, getAllStores);
router.get("/search", verifyToken, searchStores);
router.get("/:id/rating", verifyToken, getStoreRating);
router.get("/:id", verifyToken, getStoreById);

module.exports = router;
