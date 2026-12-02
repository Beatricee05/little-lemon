import greekSalad from "../assets/greek-salad.svg";
import bruschetta from "../assets/bruschetta.svg";
import lemonDessert from "../assets/lemon-dessert.svg";

// Weekly specials data, kept separate from the markup.
const specials = [
  {
    name: "Greek Salad",
    price: "$12.99",
    image: greekSalad,
    description:
      "Crispy lettuce, peppers, olives and Chicago-style feta, garnished with crunchy garlic and rosemary croutons.",
  },
  {
    name: "Bruschetta",
    price: "$5.99",
    image: bruschetta,
    description:
      "Grilled bread smeared with garlic, seasoned with salt and olive oil, and topped with fresh tomatoes.",
  },
  {
    name: "Lemon Dessert",
    price: "$5.00",
    image: lemonDessert,
    description:
      "Straight from grandma's recipe book, every ingredient sourced locally and full of flavour.",
  },
];

/** "This week's specials" section of the home page. */
function Specials() {
  return (
    <section id="menu" className="specials container" aria-labelledby="specials-title">
      <div className="section-heading">
        <h2 id="specials-title">This week's specials!</h2>
        <a href="#menu" className="button button-primary">Online Menu</a>
      </div>
      <div className="card-grid">
        {specials.map((dish) => (
          <article className="card" key={dish.name}>
            <img src={dish.image} alt={dish.name} width="400" height="260" />
            <div className="card-body">
              <div className="card-title">
                <h3>{dish.name}</h3>
                <span className="price">{dish.price}</span>
              </div>
              <p>{dish.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Specials;
