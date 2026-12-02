
const Workout = require("../models/workoutModel");

// Get All Workouts
const getWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find().sort({
      createdAt: -1,
    });

    res.status(200).json(workouts);
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch workouts",
    });
  }
};

// Create New Workout
const createWorkout = async (req, res) => {
  try {
    const { title, load, reps } = req.body;

    if (
      !title ||
      !String(title).trim() ||
      load === undefined ||
      load === "" ||
      reps === undefined ||
      reps === ""
    ) {
      return res.status(400).json({
        error: "Please fill in all fields",
      });
    }

    const numericLoad = Number(load);
    const numericReps = Number(reps);

    if (
      !Number.isFinite(numericLoad) ||
      !Number.isFinite(numericReps) ||
      numericLoad < 0 ||
      !Number.isInteger(numericReps) ||
      numericReps < 1
    ) {
      return res.status(400).json({
        error: "Please enter valid load and reps",
      });
    }

    const workout = await Workout.create({
      title: String(title).trim(),
      load: numericLoad,
      reps: numericReps,
    });

    res.status(201).json(workout);
  } catch (error) {
    res.status(400).json({
      error: error.message,
    });
  }
};

// Delete Workout
const deleteWorkout = async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      return res.status(400).json({
        error: "Invalid workout ID",
      });
    }

    const workout = await Workout.findByIdAndDelete(id);

    if (!workout) {
      return res.status(404).json({
        error: "Workout not found",
      });
    }

    res.status(200).json({
      message: "Workout deleted successfully",
      workout,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

module.exports = {
  getWorkouts,
  createWorkout,
  deleteWorkout,
};
