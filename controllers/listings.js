const Listing = require("../models/listings");

const { listingSchema } = require("../Schema");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken=process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

const ExpressError = require("../utils/ExpressError");

module.exports.index = async (req, res) => {
  let allListings = await Listing.find({});

  res.render("listings/index", { allListings });
};
module.exports.renderNewForm = (req, res) => {
  res.render("listings/new");
};

module.exports.showListing = async (req, res) => {
  let { id } = req.params;

  let list = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: {
        path: "author",
      },
    })
    .populate("owner");

  if (!list) {
    req.flash("error", "Listing not found");

    return res.redirect("/listings");
  }

  res.render("listings/perticular", { list,mapToken: process.env.MAP_TOKEN });
};
module.exports.createListing = async (req, res) => {

  let response=await geocodingClient.forwardGeocode({
  query: req.body.listing.location,
  limit: 1
})
  .send();


  let url = req.file.secure_url || req.file.path || req.file.url;
  let filename = req.file.public_id || req.file.filename;
  let result = listingSchema.validate(req.body);

  if (result.error) {
    throw new ExpressError(400, result.error.details[0].message);
  }

  let list = new Listing(req.body.listing);

  list.owner = req.user._id;
  list.image={url,filename};
  list.geometry=response.body.features[0].geometry;

  await list.save();

  req.flash("success", "New Listing Added");

  res.redirect("/listings");
};
module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;

  let list = await Listing.findById(id);

  if (!list) {
    req.flash("error", "Listing not found");

    return res.redirect("/listings");
  }
  let originalUrl = list.image && list.image.url ? list.image.url : "";
  if (originalUrl) {
    originalUrl = originalUrl.replace("/upload","/upload/h_300,w_300,e_blur:250");
  }

  res.render("listings/edit", { list ,originalUrl});
};

module.exports.updateListing = async (req, res) => {
  let { id } = req.params;

  let result = listingSchema.validate(req.body);

  if (result.error) {
    throw new ExpressError(400, result.error.details[0].message);
  }

  let listing=await Listing.findByIdAndUpdate(id, req.body.listing);
  
  let response = await geocodingClient.forwardGeocode({
    query: req.body.listing.location,
    limit: 1
  }).send();
  listing.geometry = response.body.features[0].geometry;

  if(typeof req.file!="undefined"){
    let url = req.file.secure_url || req.file.path || req.file.url;
    let filename = req.file.public_id || req.file.filename; 
  
    listing.image={url,filename};
  }
  
  await listing.save();
  
  req.flash("success", "Listing Updated");

  res.redirect(`/listings/${id}`);
};

module.exports.deleteListing = async (req, res) => {
  let { id } = req.params;

  await Listing.findByIdAndDelete(id);

  req.flash("success", "Listing Deleted");

  res.redirect("/listings");
};
