const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
  createTrip,
  getTrips,
  getTripById,
  deleteTrip,
  addActivity,
  removeActivity,
  regenerateDay,
  updatePackingItem,
} = require("../controllers/tripController");

router.post("/", auth, createTrip);

router.get("/", auth, getTrips);

router.get("/:id", auth, getTripById);

router.delete("/:id", auth, deleteTrip);

router.patch("/:id/add-activity", auth, addActivity);

router.patch("/:id/remove-activity", auth, removeActivity);

router.patch("/:id/regenerate-day", auth, regenerateDay);

router.patch("/:id/update-packing-item", auth, updatePackingItem);

module.exports = router;