import { useState } from "react";
import { todayString } from "./Main";

// Allowed occasions shown in the dropdown.
export const OCCASIONS = ["Birthday", "Anniversary", "Engagement", "Other"];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates every field and returns an object of error messages.
 * An empty object means the form is valid.
 */
export const validate = (values, availableTimes = []) => {
  const errors = {};

  if (!values.date) {
    errors.date = "Please choose a date.";
  } else if (values.date < todayString()) {
    errors.date = "The date cannot be in the past.";
  }

  if (!values.time) {
    errors.time = "Please choose a time.";
  } else if (!availableTimes.includes(values.time)) {
    errors.time = "That time is no longer available. Please pick another.";
  }

  const guests = Number(values.guests);
  if (values.guests === "" || Number.isNaN(guests)) {
    errors.guests = "Please enter the number of diners.";
  } else if (!Number.isInteger(guests) || guests < 1 || guests > 10) {
    errors.guests = "Number of diners must be between 1 and 10.";
  }

  if (!OCCASIONS.includes(values.occasion)) {
    errors.occasion = "Please choose an occasion.";
  }

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  return errors;
};

const initialValues = {
  date: "",
  time: "",
  guests: "1",
  occasion: "",
  seating: "indoor",
  name: "",
  email: "",
  requests: "",
};

/**
 * Table booking form.
 * Props:
 *  - availableTimes: array of time strings for the selected date
 *  - dispatch: reducer dispatch used to refresh times when the date changes
 *  - submitForm: called with the booking data when the form is valid
 */
function BookingForm({ availableTimes = [], dispatch = () => {}, submitForm = () => true }) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [submitError, setSubmitError] = useState("");

  const errors = validate(values, availableTimes);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    // When the date changes, fetch new times and clear the old selection.
    if (name === "date") {
      dispatch({ type: "UPDATE_TIMES", payload: value });
      setValues((prev) => ({ ...prev, date: value, time: "" }));
    }
  };

  const handleBlur = (event) => {
    setTouched((prev) => ({ ...prev, [event.target.name]: true }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Mark every field as touched so all errors become visible.
    setTouched(Object.keys(initialValues).reduce((acc, key) => ({ ...acc, [key]: true }), {}));
    if (!isValid) return;

    const ok = submitForm({ ...values, guests: Number(values.guests) });
    if (!ok) {
      setSubmitError("Sorry, we couldn't complete your booking. Please try again.");
    }
  };

  // Show an error only after the user has interacted with the field.
  const showError = (field) => touched[field] && errors[field];

  // Shared accessibility props for a field and its error message.
  const fieldProps = (field) => ({
    id: `res-${field}`,
    name: field,
    value: values[field],
    onChange: handleChange,
    onBlur: handleBlur,
    "aria-invalid": showError(field) ? "true" : "false",
    "aria-describedby": showError(field) ? `${field}-error` : undefined,
  });

  const ErrorMessage = ({ field }) =>
    showError(field) ? (
      <p id={`${field}-error`} className="error" role="alert">
        {errors[field]}
      </p>
    ) : null;

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate aria-labelledby="booking-title">
      <fieldset>
        <legend>Booking details</legend>

        <label htmlFor="res-date">Choose date *</label>
        <input type="date" min={todayString()} required {...fieldProps("date")} />
        <ErrorMessage field="date" />

        <label htmlFor="res-time">Choose time *</label>
        <select required {...fieldProps("time")}>
          <option value="">
            {values.date ? "Select a time" : "Select a date first"}
          </option>
          {availableTimes.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
        {values.date && availableTimes.length === 0 && (
          <p className="error" role="status">
            No tables are available on this date. Please choose another date.
          </p>
        )}
        <ErrorMessage field="time" />

        <label htmlFor="res-guests">Number of diners *</label>
        <input type="number" min="1" max="10" required {...fieldProps("guests")} />
        <ErrorMessage field="guests" />

        <label htmlFor="res-occasion">Occasion *</label>
        <select required {...fieldProps("occasion")}>
          <option value="">Select an occasion</option>
          {OCCASIONS.map((occasion) => (
            <option key={occasion} value={occasion}>
              {occasion}
            </option>
          ))}
        </select>
        <ErrorMessage field="occasion" />

        <fieldset className="radio-group">
          <legend>Seating preference</legend>
          {["indoor", "outdoor"].map((option) => (
            <label key={option}>
              <input
                type="radio"
                name="seating"
                value={option}
                checked={values.seating === option}
                onChange={handleChange}
              />
              {option === "indoor" ? "Indoor" : "Outdoor"}
            </label>
          ))}
        </fieldset>
      </fieldset>

      <fieldset>
        <legend>Your details</legend>

        <label htmlFor="res-name">Full name *</label>
        <input type="text" autoComplete="name" required {...fieldProps("name")} />
        <ErrorMessage field="name" />

        <label htmlFor="res-email">Email *</label>
        <input type="email" autoComplete="email" required {...fieldProps("email")} />
        <ErrorMessage field="email" />

        <label htmlFor="res-requests">Special requests (optional)</label>
        <textarea rows="3" {...fieldProps("requests")} />
      </fieldset>

      {submitError && (
        <p className="error" role="alert">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        className="button button-primary"
        disabled={!isValid}
        aria-disabled={!isValid}
        aria-label="On click: Make your reservation"
      >
        Make Your Reservation
      </button>
      <p className="hint">Fields marked * are required.</p>
    </form>
  );
}

export default BookingForm;
