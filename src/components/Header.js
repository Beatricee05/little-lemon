import { Link } from "react-router-dom";
import logo from "../assets/logo.svg";
import Nav from "./Nav";

/** Site header with the logo (links home) and the main navigation. */
function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="Little Lemon home">
          <img src={logo} alt="" width="44" height="44" />
          <span>LITTLE LEMON</span>
        </Link>
        <Nav />
      </div>
    </header>
  );
}

export default Header;
