const mongoose = require("mongoose");

const purchaseSchema = new mongoose.Schema({
  fullname: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  bankAccount: {
    type: String,
    required: true,
  },
  paymentMethod: {
    type: String,
    required: true,
  },
  carDetails: {
    type: Object, // Store the car data to keep a historical record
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

module.exports = mongoose.model("Purchase", purchaseSchema);
