
import { useEffect } from "react";
import axios from "axios";

import WorkoutDetails from "./components/WorkoutDetails";
import WorkoutForm from "./components/WorkoutForm";

import { useWorkoutsContext } from "./context/useWorkoutsContext";

import "./App.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const { workouts, dispatch } = useWorkoutsContext();

  useEffect(() => {
    const fetchWorkouts = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/api/workouts`
        );

        dispatch({
          type: "SET_WORKOUTS",
          payload: response.data,
        });
      } catch (error) {
        console.log("Error fetching workouts:", error);
      }
    };

    fetchWorkouts();
  }, [dispatch]);

  return (
    <div className="home">
      <div className="workouts">
        {workouts &&
          workouts.map((workout) => (
            <WorkoutDetails
              key={workout._id}
              workout={workout}
            />
          ))}
      </div>

      <WorkoutForm />
    </div>
  );
}

export default App;
