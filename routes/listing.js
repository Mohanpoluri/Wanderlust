// routes/listings.js

const express = require("express");

const router = express.Router();

const { isLoggedIn, isOwner } = require("../middleware.js");

const listingController = require("../controllers/listings.js");

const multer =
  require("multer");

const {
  storage
} = require("../cloudConfig");

const upload =
  multer({ storage });

/* ===== HANDLE ASYNC ERRORS ===== */

const wrapAsync = (fun) => {
  return function (req, res, next) {
    fun(req, res, next).catch(next);
  };
};

/* ===== ALL LISTINGS ===== */

router
  .route("/")

  .get(wrapAsync(listingController.index));

/* ===== NEW LISTING ===== */

router
  .route("/new")

  .get(
    isLoggedIn,

    listingController.renderNewForm,
  )

 
  .post(

    isLoggedIn,

    upload.single("listing[image]"),

    wrapAsync(
      listingController.createListing
    )

  );

/* ===== SHOW LISTING ===== */

router.get(
  "/:id",

  wrapAsync(listingController.showListing),
);

/* ===== EDIT FORM ===== */

router.get(
  "/:id/edit",

  isLoggedIn,
  isOwner,

  wrapAsync(listingController.renderEditForm),
);

/* ===== UPDATE + DELETE ===== */

router
  .route("/:id")

  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    wrapAsync(listingController.updateListing),
  )

  .delete(
    isLoggedIn,
    isOwner,

    wrapAsync(listingController.deleteListing),
  );

module.exports = router;
