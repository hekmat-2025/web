const Campground = require("../models/campground");
const path = require("path");



module.exports.index = async (req, res) => {
  const campgrounds = await Campground.find({});
  res.render("campgrounds/index", { campgrounds });
};



module.exports.rendernewForm = (req, res) => {
  res.render("campgrounds/new");
};



module.exports.createCampground = async (req, res, next) => {
  try {
    const campground = new Campground(req.body.campground);

    
    if (req.files && req.files.length > 0) {
      campground.images = req.files.map(file => ({
        url: `/uploads/${file.filename}`,  
        filename: file.filename             
      }));
    }

    campground.author = req.user ? req.user._id : null; 
    await campground.save();

    req.flash("success", "The new camp was successfully built!");
    res.redirect(`/campgrounds/${campground._id}`);

  } catch (err) {
    console.error(" Error creating campground:", err);
    req.flash("error", "There was a problem with the camp reserve.");
    res.redirect("/campgrounds/new");
  }
};



module.exports.showCampground = async (req, res) => {
  const campground = await Campground.findById(req.params.id)
    .populate({ path: 'reviews', populate: { path: 'author' } })
    .populate('author');

  if (!campground) {
    req.flash("error", "The camp was not found.");
    return res.redirect("/campgrounds");
  }

  res.render("campgrounds/show", { campground });
};



module.exports.rendereditForm = async (req, res) => {
  const { id } = req.params;
  const campground = await Campground.findById(id);

  if (!campground) {
    req.flash("error", "The camp was not found.");
    return res.redirect("/campgrounds");
  }

  res.render("campgrounds/edit", { campground });
};



module.exports.updateCampground = async (req, res) => {
  const { id } = req.params;

  
  const campground = await Campground.findByIdAndUpdate(
    id,
    { ...req.body.campground },
    { new: true }
  );

  
  if (req.files && req.files.length > 0) {
    const newImages = req.files.map(file => ({
      url: `/uploads/${file.filename}`,
      filename: file.filename,
    }));
    campground.images.push(...newImages);
  }

  await campground.save();

  req.flash("success", "Camp successfully updated!");
  res.redirect(`/campgrounds/${campground._id}`);
};



module.exports.DeleteCampground = async (req, res) => {
  const { id } = req.params;
  await Campground.findByIdAndDelete(id);

  req.flash("success", "The camp was successfully removed.");
  res.redirect("/campgrounds");
};
