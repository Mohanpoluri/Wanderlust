/* ================== IMPORTS ================== */
if(process.env.NODE_ENV != "production"){
  require("dotenv").config();

} 
const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const ejsMate = require("ejs-mate");
const methodOverride = require("method-override");
const session=require("express-session")
const MongoStore = require("connect-mongo").default;
const flash=require("connect-flash")
const passport=require("passport")
const LocalStrategy=require("passport-local");
const user=require("./models/user.js");

const ExpressError = require("./utils/ExpressError");
const db_url=process.env.ATLASDB_URL;
const store = MongoStore.create({
  mongoUrl: db_url,
  crypto: {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 3600,
});
store.on("error", () => {
  console.log("Mongo Session Store Error");
});
const sessionOptions = {
  store,
  secret: process.env.SECRET,
  saveUninitialized: false,
  resave: false,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};
app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(user.authenticate()));
passport.serializeUser(user.serializeUser());
passport.deserializeUser(user.deserializeUser());



app.use((req, res, next) => {
  res.locals.currUser = req.user;
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");

  next();
});

/* ================== ROUTES ================== */
const listingRouter = require("./routes/listing");
const reviewRouter = require("./routes/review");
const userRoute=require("./routes/user");



/* ================== MIDDLEWARE ================== */
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));

/* ================== VIEW ENGINE ================== */
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.engine("ejs", ejsMate);

/* ================== DATABASE CONNECTION ================== */
async function main() {
  await mongoose.connect(db_url);
}

main()
  .then(() => {
    console.log("wanderlust database is connected");
  })
  .catch((err) => {
    console.log("Error while connecting to the database");
  });

/* ================== ROUTES ================== */

app.get("/", (req, res) => {
  res.redirect("/listings");
});

app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/",userRoute);

/* ================== ERROR HANDLER ================== */
app.use((err, req, res, next) => {
   let { status = 500, message = "Something went wrong" } = err;

   res.status(status).render("error.ejs", { err });
});

/* ================== SERVER ================== */
app.listen(8080, () => {
  console.log("Server is running on port 8080");
});