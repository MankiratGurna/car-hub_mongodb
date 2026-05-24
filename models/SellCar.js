const mongoose = require("mongoose");

const sellCarSchema = new mongoose.Schema({
  carName: {
    type: String,
    required: true,
  },
  model: {
    type: String,
    required: true,
  },
  fuelType: {
    type: String,
    required: true,
  },
  bodyType: {
    type: String,
    required: true,
  },
  rate: {
    type: Number,
    required: true,
  },
  documentPhoto: {
    type: String, // URL/path to the uploaded document
    required: true,
  },
  carPhotos: {
    type: [String], // Array of URLs/paths to the uploaded photos
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model("SellCar", sellCarSchema);
