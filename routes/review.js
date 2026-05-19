const express = require("express");

const router = express.Router({ mergeParams: true });

const listing = require("../models/listings");
const Review = require("../models/review");

const ExpressError = require("../utils/ExpressError");
const { isLoggedIn,isReviewAuthor } = require("../middleware");
const reviewController=require("../controllers/review")

/* ===== HANDLE ASYNC ERRORS ===== */
const wrapAsync = (fun) => {
  return function (req, res, next) {
    fun(req, res, next).catch(next);
  };
};

/* ---------- CREATE REVIEW ---------- */
router.post(
  "/",isLoggedIn,
  wrapAsync(reviewController.createReview)
);

/* ---------- DELETE REVIEW ---------- */
router.delete(
  "/:reviewId",isLoggedIn,isReviewAuthor,
  wrapAsync(reviewController.deleteReview)
);

module.exports = router;