import { Link, useLocation } from "react-router-dom";

/** Shown after a successful booking, summarising the reservation. */
function ConfirmedBooking() {
  const { state: booking } = useLocation();

  // Edge case: the page was opened directly without a booking.
  if (!booking) {
    return (
      <section className="confirmed container" aria-labelledby="confirmed-title">
        <h1 id="confirmed-title">No booking found</h1>
        <p>We couldn't find a reservation to show.</p>
        <Link to="/booking" className="button button-primary">
          Reserve a Table
        </Link>
      </section>
    );
  }

  return (
    <section className="confirmed container" aria-labelledby="confirmed-title">
      <h1 id="confirmed-title">Your booking is confirmed!</h1>
      <p>Thank you, {booking.name}. We look forward to seeing you.</p>
      <dl className="summary">
        <dt>Date</dt>
        <dd>{booking.date}</dd>
        <dt>Time</dt>
        <dd>{booking.time}</dd>
        <dt>Diners</dt>
        <dd>{booking.guests}</dd>
        <dt>Occasion</dt>
        <dd>{booking.occasion}</dd>
        <dt>Seating</dt>
        <dd>{booking.seating}</dd>
      </dl>
      <p>A confirmation email has been sent to {booking.email}.</p>
      <Link to="/" className="button button-primary">
        Back to Home
      </Link>
    </section>
  );
}

export default ConfirmedBooking;
