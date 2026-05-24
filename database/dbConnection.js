const mongoose = require("mongoose");

const dbConnection = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing");
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Connected");
  } catch (err) {
    console.log("Database connection error:", err.message);
  }
};

module.exports = dbConnection;
