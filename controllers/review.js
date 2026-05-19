const listing=require("../models/listings");
const Review=require("../models/review");

module.exports.createReview=async (req, res) => {
    let { id } = req.params;

    if (!req.body.comment || req.body.comment.trim() === "") {
      throw new ExpressError(400, "Review cannot be empty");
    }

    let list = await listing.findById(id);

    let review = new Review({
      comment: req.body.comment,
      rating: req.body.rating,
    });
    review.author=req.user._id;
    list.reviews.push(review);

    await review.save();
    await list.save();

    res.redirect(`/listings/${id}`);
  }

  module.exports.deleteReview=async (req, res) => {
    let { id, reviewId } = req.params;

    await listing.findByIdAndUpdate(id, {
      $pull: { reviews: reviewId },
    });

    await Review.findByIdAndDelete(reviewId);

    res.redirect(`/listings/${id}`);
  }