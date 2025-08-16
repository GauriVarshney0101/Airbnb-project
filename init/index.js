const Listing = require("../models/listing");
const mongoose = require("mongoose");
const initdata = require("./data");

mongoose.connect("mongodb://127.0.0.1:27017/wanderLust");

const initdb = async () => {
  await Listing.deleteMany({});
  initdata.data = initdata.data.map((obj) => ({
    ...obj,
    owner: "689d85353fd918679fb87ed0",
  }));
  try {
    await Listing.insertMany(initdata.data);
    console.log("All listings inserted successfully!");
  } catch (err) {
    console.error("Insert failed:", err);
  }

  console.log("data was init");
  console.log(initdata.data.length); // Should be 30
};
initdb();
