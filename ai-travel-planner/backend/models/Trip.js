const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema({
  title: String,
  description: String,
  estimatedCostUSD: Number,
  timeOfDay: String,
});

const hotelSchema = new mongoose.Schema({
  name: String,
  tier: String,
  estimatedCostNightUSD: Number,
  rating: String,
});

const packingItemSchema = new mongoose.Schema({
  item: String,
  reason: String,
  isPacked: {
    type: Boolean,
    default: false,
  },
});

const packingCategorySchema = new mongoose.Schema({
  category: String, // "Travel Documents", "Activity-Specific Equipment", "Climate Wear"
  items: [packingItemSchema],
});

const tripSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    destination: {
      type: String,
      required: true,
    },

    durationDays: {
      type: Number,
      required: true,
    },

    budgetTier: {
      type: String,
      enum: ["Low", "Medium", "High"],
      required: true,
    },

    interests: [String],

    itinerary: [
      {
        dayNumber: Number,
        activities: [activitySchema],
      },
    ],

    hotels: [hotelSchema],

    estimatedBudget: {
      transport: Number,
      accommodation: Number,
      food: Number,
      activities: Number,
      total: Number,
    },

    // Weather-Aware Packing Assistant
    weatherInfo: {
      climate: String,
      season: String,
    },

    packingList: [packingCategorySchema],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Trip", tripSchema);