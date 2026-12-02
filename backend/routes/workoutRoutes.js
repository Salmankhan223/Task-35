
const express = require("express");
const router = express.Router();

const {
  getWorkouts,
  createWorkout,
  deleteWorkout,
} = require("../controllers/workoutController");

// GET all workouts
router.get("/", getWorkouts);

// POST new workout
router.post("/", createWorkout);

// DELETE workout
router.delete("/:id", deleteWorkout);

module.exports = router;
