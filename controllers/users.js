const User=require("../models/user")

module.exports.renderSignUpForm=(req, res) => {
  res.render("Users/signup");
};

module.exports.renderLoginForm=(req, res) => {
  res.render("Users/login");
}
module.exports.signup=
  async (req, res, next) => {
    try {
      const { username, email, password } = req.body;

      const newUser = new User({
        email,
        username,
      });

      const registeredUser = await User.register(newUser, password);

      req.login(registeredUser, (err) => {
        if (err) {
          return next(err);
        }

        req.flash("success", "User Registered Successfully");

        res.redirect("/listings");
      });
    } catch (err) {
      req.flash("error", err.message);

      res.redirect("/signup");
    }
  }

  module.exports.login=async (req, res) => {
    req.flash("success", "Welcome Back!");

    let redirectUrl = res.locals.redirectUrl || "/listings";

    res.redirect(redirectUrl);
  }

  module.exports.logOut=(req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.flash("success", "You are logged out now");

    res.redirect("/listings");
  });
}