const Listing = require("./models/listings");
const Review =require("./models/review");
/* ===== AUTH MIDDLEWARE ===== */

module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    req.session.redirectUrl = req.originalUrl;

    req.flash("error", "Need to login first");

    return res.redirect("/login");
  }

  next();
};

/* ===== SAVE REDIRECT URL ===== */

module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }

  next();
};

module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  if (!listing.owner.equals(req.user._id)) {
    req.flash("error", "You have no permission to do this task");
    return res.redirect(`/listings/${id}`);
  }
  next();
};

/* ===== REVIEW AUTHOR ===== */

module.exports.isReviewAuthor = async (req, res, next) => {
  let { id, reviewId } = req.params;

  let review = await Review.findById(reviewId);

  if (!review) {
    req.flash("error", "Review not found");

    return res.redirect(`/listings/${id}`);
  }

  if (!review.author.equals(req.user._id)) {
    req.flash("error", "You are not the author of this review");

    return res.redirect(`/listings/${id}`);
  }

  next();
};
