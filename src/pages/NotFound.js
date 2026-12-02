import { Link } from "react-router-dom";

/** Fallback page for unknown URLs. */
function NotFound() {
  return (
    <section className="container" aria-labelledby="notfound-title">
      <h1 id="notfound-title">Page not found</h1>
      <p>Sorry, the page you are looking for doesn't exist.</p>
      <Link to="/" className="button button-primary">Back to Home</Link>
    </section>
  );
}

export default NotFound;
