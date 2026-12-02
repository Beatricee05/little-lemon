import logo from "../assets/logo.svg";
import { navLinks } from "./Nav";

/** Site footer with navigation, contact details and social links. */
function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <img src={logo} alt="Little Lemon logo" width="64" height="64" />

        <nav aria-label="Footer navigation">
          <h2>Navigation</h2>
          <ul>
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.to}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <address>
          <h2>Contact</h2>
          <p>123 Lemon Street, Chicago, IL</p>
          <p>
            <a href="tel:+13125550199">(312) 555-0199</a>
          </p>
          <p>
            <a href="mailto:hello@littlelemon.example">hello@littlelemon.example</a>
          </p>
        </address>

        <section aria-labelledby="social-heading">
          <h2 id="social-heading">Social Media</h2>
          <ul>
            <li><a href="https://www.facebook.com">Facebook</a></li>
            <li><a href="https://www.instagram.com">Instagram</a></li>
          </ul>
        </section>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Little Lemon</p>
    </footer>
  );
}

export default Footer;
