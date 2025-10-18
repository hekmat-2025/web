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
    const randomCity = Math.floor(Math.random() * cities.length);
    const price = Math.floor(Math.random() * 20) + 10;
    const camp = new Campground({
      author: '68bb355426c971916073eb6c',
      location: `${cities[randomCity].city}, ${cities[randomCity].state}`,
      title: `${sample(descriptors)} ${sample(places)}`,
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi accusamus magnam. Incidunt repellat temporibus, rem aliquam nam accusamus sunt consectetur, maxime, libero dolorem facilis vitae cumque.",
      price,
      images: [
        {
          url: "https://source.unsplash.com/collection/483251",
          filename: "default"
        }
      ],
    });
    await camp.save();
  }
  console.log("✅ Database seeded successfully!");
};

seedDB().then(() => {
  mongoose.connection.close();
});
