import { useReducer } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import HomePage from "../pages/HomePage";
import BookingPage from "../pages/BookingPage";
import ConfirmedBooking from "../pages/ConfirmedBooking";
import NotFound from "../pages/NotFound";
import { fetchAPI, submitAPI } from "../api/api";

/** Returns today's date as a "YYYY-MM-DD" string in local time. */
export const todayString = () => {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().split("T")[0];
};

/** Converts "YYYY-MM-DD" into a local Date (avoids UTC off-by-one bugs). */
export const parseDate = (dateString) => {
  const [year, month, day] = String(dateString).split("-").map(Number);
  return new Date(year, month - 1, day);
};

/** Initial state for the reducer: available times for today. */
export const initializeTimes = () => fetchAPI(new Date());

/**
 * Reducer that updates the available times whenever the
 * user selects a new date in the booking form.
 */
export const updateTimes = (state, action) => {
  if (action.type === "UPDATE_TIMES") {
    return fetchAPI(parseDate(action.payload));
  }
  return state;
};

/** Holds booking state and defines the app's routes. */
function Main() {
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);
  const navigate = useNavigate();

  // Sends the booking to the API and shows the confirmation page on success.
  const submitForm = (formData) => {
    const success = submitAPI(formData);
    if (success) {
      navigate("/confirmed", { state: formData });
    }
    return success;
  };

  return (
    <main id="main-content">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/booking"
          element={
            <BookingPage
              availableTimes={availableTimes}
              dispatch={dispatch}
              submitForm={submitForm}
            />
          }
        />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  );
}

export default Main;
