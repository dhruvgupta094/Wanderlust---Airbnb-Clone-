const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const dbUrl = "mongodb+srv://dhruvgupta8077_db_user:dhruv123@cluster0.2h6cpdo.mongodb.net/?appName=Cluster0";

const MONGO_URL = dbUrl;
main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});
  const listings = initData.data.map((item) => ({ ...item, owner: "68ffc0e9400ffded0778ca52" }));
  await Listing.insertMany(listings);
  console.log("data was initialized");
};

initDB();