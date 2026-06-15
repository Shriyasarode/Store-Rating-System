const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  submitRating,
  getMyRatings,
} = require("../controllers/ratingController");

router.post("/", verifyToken, submitRating);
router.get("/my-ratings", verifyToken, getMyRatings);

module.exports = router;
