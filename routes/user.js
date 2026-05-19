const express = require("express");

const router = express.Router();
const User = require("../models/user.js");
const passport = require("passport");
const { isLoggedIn, saveRedirectUrl } = require("../middleware.js");
const userController=require("../controllers/users.js")

/* ===== HANDLE ASYNC ERRORS ===== */

const wrapAsync = (fun) => {

  return function (req, res, next) {

    fun(req, res, next)
      .catch(next);
  };
};

router.route("/signup").get( userController.renderSignUpForm).post(
  wrapAsync(userController.signup)
);



router.route("/login").get(userController.renderLoginForm).post(

  saveRedirectUrl,

  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),

  userController.login,
)



router.route("/logout").get(userController.logOut);

module.exports = router;
