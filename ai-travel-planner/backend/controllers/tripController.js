const Trip = require("../models/Trip");
const {
  generateTrip,
  regenerateTripDay,
  generateWeatherAwarePacking,
} = require("../services/groqService");

function normalizeHotels(hotels = []) {
  return hotels.map((hotel) => {
    if (typeof hotel === "string") {
      return {
        name: hotel,
        tier: "Budget",
        estimatedCostNightUSD: 50,
        rating: "4.0/5",
      };
    }

    return hotel;
  });
}

function normalizePackingList(packingData = {}) {
  if (!packingData.packingCategories || packingData.packingCategories.length === 0) {
    return [
      {
        category: "Travel Documents",
        items: [
          {
            item: "Passport",
            reason: "Required for international travel",
            isPacked: false,
          },
        ],
      },
      {
        category: "Activity-Specific Equipment",
        items: [
          {
            item: "Comfortable shoes",
            reason: "For all activities",
            isPacked: false,
          },
        ],
      },
      {
        category: "Climate Wear",
        items: [
          {
            item: "Appropriate clothing",
            reason: "For climate conditions",
            isPacked: false,
          },
        ],
      },
    ];
  }

  return packingData.packingCategories.map((category) => ({
    category: category.category,
    items: (category.items || []).map((item) => ({
      item: item.item || "Unknown",
      reason: item.reason || "Recommended",
      isPacked: false,
    })),
  }));
}

exports.createTrip = async (req, res) => {
  try {
    const { destination, durationDays, budgetTier, interests } = req.body;

    // Validate inputs
    if (!destination || !durationDays || !budgetTier || !interests || interests.length === 0) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (durationDays < 1 || durationDays > 90) {
      return res.status(400).json({
        success: false,
        message: "Duration must be between 1 and 90 days",
      });
    }

    // Generate trip with Gemini
    const aiResponse = await generateTrip({
      destination,
      durationDays,
      budgetTier,
      interests,
    });

    const cleanJson = JSON.parse(aiResponse);

    // Create initial trip
    const trip = new Trip({
      userId: req.user.id,
      destination,
      durationDays,
      budgetTier,
      interests,
      itinerary: cleanJson.itinerary || [],
      hotels: normalizeHotels(cleanJson.hotels),
      estimatedBudget: cleanJson.estimatedBudget || {},
    });

    // Generate weather-aware packing list
    const packingResponse = await generateWeatherAwarePacking({
      destination,
      durationDays,
      interests,
      itinerary: cleanJson.itinerary || [],
    });

    const packingData = JSON.parse(packingResponse);
    trip.weatherInfo = {
      climate: packingData.climate || "Temperate",
      season: packingData.season || "Unknown",
    };
    trip.packingList = normalizePackingList(packingData);

    await trip.save();

    res.status(201).json({
      success: true,
      message: "Trip created successfully with AI-generated itinerary and packing list",
      trip,
    });
  } catch (error) {
    console.error("Trip creation error:", error);

    res.status(500).json({
      success: false,
      message: error.message || "Failed to create trip",
    });
  }
};

exports.getTrips = async (req, res) => {
  try {
    const trips = await Trip.find({
      userId: req.user.id,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      trips,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getTripById = async (req, res) => {
  try {
    const trip = await Trip.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    res.status(200).json({
      success: true,
      trip,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    await trip.deleteOne();

    res.status(200).json({
      success: true,
      message: "Trip deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.addActivity = async (req, res) => {
  try {
    const { dayNumber, activity } = req.body;

    if (!dayNumber || !activity) {
      return res.status(400).json({
        success: false,
        message: "Day number and activity are required",
      });
    }

    const trip = await Trip.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    const day = trip.itinerary.find((item) => item.dayNumber === Number(dayNumber));

    if (!day) {
      return res.status(404).json({
        success: false,
        message: "Day not found",
      });
    }

    day.activities.push({
      title: activity.title,
      description: activity.description,
      estimatedCostUSD: activity.estimatedCostUSD || 0,
      timeOfDay: activity.timeOfDay || "Afternoon",
    });

    await trip.save();

    res.status(200).json({
      success: true,
      message: "Activity added successfully",
      trip,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.removeActivity = async (req, res) => {
  try {
    const { dayNumber, activityId } = req.body;

    if (!dayNumber || !activityId) {
      return res.status(400).json({
        success: false,
        message: "Day number and activity ID are required",
      });
    }

    const trip = await Trip.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    const day = trip.itinerary.find((item) => item.dayNumber === Number(dayNumber));

    if (!day) {
      return res.status(404).json({
        success: false,
        message: "Day not found",
      });
    }

    day.activities = day.activities.filter(
      (activity) => activity._id.toString() !== activityId
    );

    await trip.save();

    res.status(200).json({
      success: true,
      message: "Activity removed successfully",
      trip,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.regenerateDay = async (req, res) => {
  try {
    const { dayNumber, instruction } = req.body;

    if (!dayNumber || !instruction) {
      return res.status(400).json({
        success: false,
        message: "Day number and instruction are required",
      });
    }

    const trip = await Trip.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    const dayIndex = trip.itinerary.findIndex(
      (day) => day.dayNumber === Number(dayNumber)
    );

    if (dayIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Day not found",
      });
    }

    // Regenerate with Gemini
    const response = await regenerateTripDay({
      destination: trip.destination,
      dayNumber: Number(dayNumber),
      instruction,
      interests: trip.interests,
    });

    const parsed = JSON.parse(response);

    trip.itinerary[dayIndex] = {
      dayNumber: parsed.dayNumber,
      activities: parsed.activities,
    };

    await trip.save();

    res.status(200).json({
      success: true,
      message: `Day ${dayNumber} regenerated successfully`,
      trip,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updatePackingItem = async (req, res) => {
  try {
    const { categoryIndex, itemIndex, isPacked } = req.body;

    if (categoryIndex === undefined || itemIndex === undefined || isPacked === undefined) {
      return res.status(400).json({
        success: false,
        message: "Category index, item index, and isPacked status are required",
      });
    }

    const trip = await Trip.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    if (
      categoryIndex < 0 ||
      categoryIndex >= trip.packingList.length ||
      itemIndex < 0 ||
      itemIndex >= trip.packingList[categoryIndex].items.length
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid category or item index",
      });
    }

    trip.packingList[categoryIndex].items[itemIndex].isPacked = isPacked;

    await trip.save();

    res.status(200).json({
      success: true,
      message: "Packing item updated successfully",
      trip,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

function normalizePackingList(packingList = []) {
  return packingList.map((item) => {
    if (typeof item === "string") {
      return {
        item,
        category: "Other",
        isPacked: false,
      };
    }

    return {
      item: item.item || "Unknown",
      category: item.category || "Other",
      isPacked: false,
    };
  });
}

function normalizeHotels(hotels = []) {
  return hotels.map((hotel) => {
    if (typeof hotel === "string") {
      return {
        name: hotel,
        tier: "Budget",
        estimatedCostNightUSD: 50,
        rating: "4.0/5",
      };
    }

    return hotel;
  });
}

exports.createTrip = async (req, res) => {
  try {
    const {
      destination,
      durationDays,
      budgetTier,
      interests,
    } = req.body;

    const aiResponse = await generateTrip({
      destination,
      durationDays,
      budgetTier,
      interests,
    });

    const cleanJson = JSON.parse(
      aiResponse.replace(/```json|```/g, "")
    );

    const trip = await Trip.create({
      userId: req.user.id,
      destination,
      durationDays,
      budgetTier,
      interests,
      itinerary: cleanJson.itinerary || [],
      hotels: normalizeHotels(cleanJson.hotels),
      estimatedBudget:
        cleanJson.estimatedBudget || {},
      packingList: normalizePackingList(
        cleanJson.packingList
      ),
    });

    res.status(201).json({
      success: true,
      trip,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getTrips = async (req, res) => {
  try {

    const trips = await Trip.find({
      userId: req.user.id,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      trips,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

exports.getTripById = async (req, res) => {
  try {

    const trip = await Trip.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    res.status(200).json({
      success: true,
      trip,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

exports.deleteTrip = async (req, res) => {
  try {

    const trip = await Trip.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    await trip.deleteOne();

    res.status(200).json({
      success: true,
      message: "Trip deleted",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

exports.addActivity = async (req, res) => {
  try {
    const { dayNumber, activity } = req.body;

    const trip = await Trip.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    const day = trip.itinerary.find(
      (d) => d.dayNumber === dayNumber
    );

    if (!day) {
      return res.status(404).json({
        success: false,
        message: "Day not found",
      });
    }

    day.activities.push(activity);

    await trip.save();

    res.status(200).json({
      success: true,
      trip,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.addActivity = async (req, res) => {
  try {
    const { dayNumber, activity } = req.body;

    const trip = await Trip.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    const day = trip.itinerary.find(
      (item) => item.dayNumber === Number(dayNumber)
    );

    if (!day) {
      return res.status(404).json({
        success: false,
        message: "Day not found",
      });
    }

    day.activities.push({
      title: activity.title,
      description: activity.description,
      estimatedCostUSD:
        activity.estimatedCostUSD || 0,
      timeOfDay:
        activity.timeOfDay || "Afternoon",
    });

    await trip.save();

    res.status(200).json({
      success: true,
      message: "Activity added successfully",
      trip,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

exports.removeActivity = async (req, res) => {
  try {

    const {
      dayNumber,
      activityId,
    } = req.body;

    const trip = await Trip.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    const day = trip.itinerary.find(
      (item) => item.dayNumber === Number(dayNumber)
    );

    if (!day) {
      return res.status(404).json({
        success: false,
        message: "Day not found",
      });
    }

    day.activities =
      day.activities.filter(
        (activity) =>
          activity._id.toString() !== activityId
      );

    await trip.save();

    res.status(200).json({
      success: true,
      message: "Activity removed successfully",
      trip,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

exports.regenerateDay = async (req, res) => {
  try {

    const {
      dayNumber,
      instruction,
    } = req.body;

    const trip = await Trip.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    const response =
      await regenerateTripDay({
        destination: trip.destination,
        dayNumber,
        instruction,
      });

    const parsed = JSON.parse(
      response.replace(/```json|```/g, "")
    );

    const dayIndex =
      trip.itinerary.findIndex(
        (day) =>
          day.dayNumber === Number(dayNumber)
      );

    if (dayIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Day not found",
      });
    }

    trip.itinerary[dayIndex] = {
      dayNumber: parsed.dayNumber,
      activities: parsed.activities,
    };

    await trip.save();

    res.status(200).json({
      success: true,
      message: `Day ${dayNumber} regenerated`,
      trip,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

