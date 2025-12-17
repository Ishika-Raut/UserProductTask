const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("MongoDb connected!");
  } catch (error) {
    console.log("MongoDb connection error!", error.message);
  }
};

module.exports = connectDB;
