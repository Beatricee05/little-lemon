import restaurantImg from "../assets/restaurant.svg";

/** About section describing the restaurant. */
function About() {
  return (
    <section id="about" className="about container" aria-labelledby="about-title">
      <div>
        <h2 id="about-title">Little Lemon</h2>
        <p className="subtitle">Chicago</p>
        <p>
          Little Lemon is owned by two Italian brothers, Mario and Adrian, who
          moved to the United States to pursue their shared dream of owning a
          restaurant. Drawing on family recipes, they serve classic
          Mediterranean dishes with a modern twist.
        </p>
      </div>
      <img
        src={restaurantImg}
        alt="The Little Lemon dining room"
        width="400"
        height="260"
      />
    </section>
  );
}

export default About;
