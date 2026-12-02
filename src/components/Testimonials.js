// Sample customer reviews shown on the home page (illustrative placeholders).
const reviews = [
  { name: "Customer A", rating: 5, text: "Lovely food and quick online booking." },
  { name: "Customer B", rating: 4, text: "The lemon dessert is a must-try." },
  { name: "Customer C", rating: 5, text: "Friendly staff and a relaxed atmosphere." },
  { name: "Customer D", rating: 5, text: "Booking a table for our group took a minute." },
];

/** Testimonials section with star ratings. */
function Testimonials() {
  return (
    <section className="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <h2 id="testimonials-title">Testimonials</h2>
        <ul className="review-grid">
          {reviews.map((review) => (
            <li className="review" key={review.name}>
              <p aria-label={`Rating: ${review.rating} out of 5`}>
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </p>
              <h3>{review.name}</h3>
              <blockquote>{review.text}</blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Testimonials;
