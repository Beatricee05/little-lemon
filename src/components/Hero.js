import { Link } from "react-router-dom";
import heroImg from "../assets/hero-food.svg";

/** Call-to-action banner at the top of the home page. */
function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <div className="hero-text">
          <h1 id="hero-title">Little Lemon</h1>
          <p className="subtitle">Chicago</p>
          <p>
            We are a family-owned Mediterranean restaurant, focused on
            traditional recipes served with a modern twist.
          </p>
          <Link to="/booking" className="button button-primary">
            Reserve a Table
          </Link>
        </div>
        <img
          className="hero-image"
          src={heroImg}
          alt="A Mediterranean dish served at Little Lemon"
          width="400"
          height="260"
        />
      </div>
    </section>
  );
}

export default Hero;
