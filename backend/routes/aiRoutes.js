const express = require("express");

const router = express.Router();

const protect = require(
  "../middleware/authMiddleware"
);

const {
  generateRecommendation
} = require(
  "../controllers/aiController"
);

router.post(
  "/recommend",
  protect,
  generateRecommendation
);

module.exports = router;