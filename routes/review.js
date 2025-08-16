const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync");

const { validateReview, isLoggedIn, isAuthor } = require("../middleware");
const reviewController = require("../controllers/review");
//reviews
//post

//Post review route
router.post(
  "/",
  isLoggedIn,
  validateReview,
  wrapAsync(reviewController.reviewForm)
);
//delete review route
router.delete(
  "/:reviewId",
  isLoggedIn,
  isAuthor,
  wrapAsync(reviewController.reviewDelete)
);
module.exports = router;
