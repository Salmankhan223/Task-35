
import { useState } from "react";
import axios from "axios";
import { useWorkoutsContext } from "../context/useWorkoutsContext";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function WorkoutForm() {
  const { dispatch } = useWorkoutsContext();

  const [title, setTitle] = useState("");
  const [load, setLoad] = useState("");
  const [reps, setReps] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!title.trim() || load === "" || reps === "") {
      setError("Please fill in all fields");
      return;
    }

    if (
      !Number.isFinite(Number(load)) ||
      !Number.isFinite(Number(reps)) ||
      Number(load) < 0 ||
      !Number.isInteger(Number(reps)) ||
      Number(reps) < 1
    ) {
      setError("Please enter valid load and reps");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        `${API_URL}/api/workouts`,
        {
          title,
          load: Number(load),
          reps: Number(reps),
        }
      );

      dispatch({
        type: "CREATE_WORKOUT",
        payload: response.data,
      });

      setTitle("");
      setLoad("");
      setReps("");
    } catch (error) {
      setError(
        error.response?.data?.error || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="create" onSubmit={handleSubmit}>
      <h3>Add a New Workout</h3>

      <label>Workout Title:</label>
      <input
        type="text"
        onChange={(e) => setTitle(e.target.value)}
        value={title}
        placeholder="Enter workout title"
      />

      <label>Load (in Kgs):</label>
      <input
        type="number"
        min="0"
        step="any"
        onChange={(e) => setLoad(e.target.value)}
        value={load}
        placeholder="Enter load"
      />

      <label>Reps:</label>
      <input
        type="number"
        min="1"
        step="1"
        onChange={(e) => setReps(e.target.value)}
        value={reps}
        placeholder="Enter reps"
      />

      <button type="submit" disabled={loading}>
        {loading ? "Adding..." : "Add Workout"}
      </button>

      {error && <div className="error">{error}</div>}
    </form>
  );
}

export default WorkoutForm;
