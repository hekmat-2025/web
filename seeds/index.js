const mongoose = require("mongoose");
const cities = require("./cities");
const { places, descriptors } = require("./seedHelpers");
const Campground = require("../models/campground");

mongoose.connect("mongodb://localhost:27017/AFG-camp");

const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error"));
db.once("open", () => {
  console.log("Database connected");
});

const sample = (array) => array[Math.floor(Math.random() * array.length)];

const seedDB = async () => {
  await Campground.deleteMany({});
  for (let i = 0; i < 50; i++) {
    const random1000 = Math.floor(Math.random() * 1000);
    const prise = Math.floor(Math.random() * 20) + 10;
    const camp = new Campground({
      author: '68bb355426c971916073eb6c',
      location: `${cities[random1000].city}, ${cities[random1000].state}`,
      title: `${sample(descriptors)} ${sample(places)}`,
      image: `https:/source.unsplash.com/collection/483251`,
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi, accusamusmagnam. Incidunt repellat temporibus, rem aliquam nam accusamus suntconsectetur, maxime, libero dolorem facilis vitae cumque. Explicabo liberocorporis vitae",
      prise,
    });
    await camp.save();
  }
};

seedDB().then(() => {
  mongoose.connection.close();
});
