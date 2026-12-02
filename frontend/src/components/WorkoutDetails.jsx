
import { useWorkoutsContext } from "../context/useWorkoutsContext";
import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function WorkoutDetails({ workout }) {
  const { dispatch } = useWorkoutsContext();

  const handleClick = async () => {
    try {
      await axios.delete(
        `${API_URL}/api/workouts/${workout._id}`
      );

      dispatch({
        type: "DELETE_WORKOUT",
        payload: workout,
      });
    } catch (error) {
      console.log(error);
      alert(
        error.response?.data?.error || "Unable to delete workout"
      );
    }
  };

  return (
    <div className="workout-details">
      <h4>{workout.title}</h4>

      <p>
        <strong>Load (kg):</strong> {workout.load}
      </p>

      <p>
        <strong>Reps:</strong> {workout.reps}
      </p>

      <p className="created-time">
        {new Date(workout.createdAt).toLocaleString()}
      </p>

      <button className="delete-btn" onClick={handleClick}>
        🗑️
      </button>
    </div>
  );
}

export default WorkoutDetails;
