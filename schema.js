const mongoose = require("mongoose");

const Schema = mongoose.Schema;

/**
 * Review Schema
 */
const ReviewSchema = new Schema({
  reviewerName: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  comment: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },
});

/**
 * Product Schema
 */
const ProductSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ["electronics", "fashion", "home", "books"],
  },
  price: {
    type: Number,
    required: true,
    min: 1,
  },
  inStock: {
    type: Boolean,
    default: true,
  },
  releaseDate: {
    type: Date,
  },
  reviews: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
});

// Compile models
const Product = mongoose.model("Product", ProductSchema);
const Review = mongoose.model("Review", ReviewSchema);

module.exports = { Product, Review };
