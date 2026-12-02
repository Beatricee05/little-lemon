import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm, { validate } from "../components/BookingForm";
import { todayString } from "../components/Main";

const times = ["17:00", "18:00", "19:00"];

// Helper that renders the form with mock props.
const setup = (props = {}) => {
  const dispatch = jest.fn();
  const submitForm = jest.fn(() => true);
  render(
    <BookingForm availableTimes={times} dispatch={dispatch} submitForm={submitForm} {...props} />
  );
  return { dispatch, submitForm };
};

// Fills every required field with valid data.
const fillValidForm = () => {
  fireEvent.change(screen.getByLabelText(/choose date/i), { target: { value: todayString() } });
  fireEvent.change(screen.getByLabelText(/choose time/i), { target: { value: "18:00" } });
  fireEvent.change(screen.getByLabelText(/number of diners/i), { target: { value: "4" } });
  fireEvent.change(screen.getByLabelText(/occasion/i), { target: { value: "Birthday" } });
  fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: "Lucy Bennett" } });
  fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "lucy@example.com" } });
};

describe("BookingForm", () => {
  test("renders the static labels", () => {
    setup();
    expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of diners/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
  });

  test("renders the available times as options", () => {
    setup();
    times.forEach((time) => {
      expect(screen.getByRole("option", { name: time })).toBeInTheDocument();
    });
  });

  test("applies HTML5 validation attributes", () => {
    setup();
    const date = screen.getByLabelText(/choose date/i);
    const guests = screen.getByLabelText(/number of diners/i);
    expect(date).toHaveAttribute("type", "date");
    expect(date).toHaveAttribute("min", todayString());
    expect(date).toBeRequired();
    expect(guests).toHaveAttribute("min", "1");
    expect(guests).toHaveAttribute("max", "10");
    expect(screen.getByLabelText(/email/i)).toHaveAttribute("type", "email");
  });

  test("dispatches UPDATE_TIMES when the date changes", () => {
    const { dispatch } = setup();
    fireEvent.change(screen.getByLabelText(/choose date/i), { target: { value: "2030-05-10" } });
    expect(dispatch).toHaveBeenCalledWith({ type: "UPDATE_TIMES", payload: "2030-05-10" });
  });

  test("submit button is disabled while the form is invalid", () => {
    setup();
    expect(screen.getByRole("button", { name: /make your reservation/i })).toBeDisabled();
  });

  test("submits the booking when the form is valid", () => {
    const { submitForm } = setup();
    fillValidForm();
    const button = screen.getByRole("button", { name: /make your reservation/i });
    expect(button).toBeEnabled();
    fireEvent.click(button);
    expect(submitForm).toHaveBeenCalledWith(
      expect.objectContaining({ time: "18:00", guests: 4, occasion: "Birthday", name: "Lucy Bennett" })
    );
  });

  test("shows an error message for an invalid email after blur", () => {
    setup();
    const email = screen.getByLabelText(/email/i);
    fireEvent.change(email, { target: { value: "not-an-email" } });
    fireEvent.blur(email);
    expect(screen.getByText(/valid email address/i)).toBeInTheDocument();
    expect(email).toHaveAttribute("aria-invalid", "true");
  });

  test("shows an error when the number of diners is out of range", () => {
    setup();
    const guests = screen.getByLabelText(/number of diners/i);
    fireEvent.change(guests, { target: { value: "25" } });
    fireEvent.blur(guests);
    expect(screen.getByText(/between 1 and 10/i)).toBeInTheDocument();
  });

  test("shows a message when no times are available for a date", () => {
    setup({ availableTimes: [] });
    fireEvent.change(screen.getByLabelText(/choose date/i), { target: { value: todayString() } });
    expect(screen.getByText(/no tables are available/i)).toBeInTheDocument();
  });

  test("shows an error if the booking API rejects the booking", () => {
    setup({ submitForm: jest.fn(() => false) });
    fillValidForm();
    fireEvent.click(screen.getByRole("button", { name: /make your reservation/i }));
    expect(screen.getByText(/couldn't complete your booking/i)).toBeInTheDocument();
  });
});

describe("validate()", () => {
  const valid = {
    date: todayString(),
    time: "18:00",
    guests: "2",
    occasion: "Anniversary",
    name: "Al",
    email: "a@b.co",
  };

  test("returns no errors for valid data", () => {
    expect(validate(valid, times)).toEqual({});
  });

  test("rejects a date in the past", () => {
    expect(validate({ ...valid, date: "2000-01-01" }, times).date).toMatch(/past/i);
  });

  test("rejects a time that is not available", () => {
    expect(validate({ ...valid, time: "23:30" }, times).time).toMatch(/no longer available/i);
  });
});
