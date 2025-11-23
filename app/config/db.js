const mongoose = require("mongoose");

const connectdb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Mongo DB Connected Successfully");
  } catch (error) {
    console.error("MongoDb connection failed", err);
    process.exit(1);
  }
};

module.exports = connectdb;
