import BookingForm from "../components/BookingForm";

/** Page wrapper for the table booking form. */
function BookingPage({ availableTimes, dispatch, submitForm }) {
  return (
    <section className="booking container" aria-labelledby="booking-title">
      <h1 id="booking-title">Reserve a Table</h1>
      <p>Book your table at Little Lemon in under a minute.</p>
      <BookingForm
        availableTimes={availableTimes}
        dispatch={dispatch}
        submitForm={submitForm}
      />
    </section>
  );
}

export default BookingPage;
