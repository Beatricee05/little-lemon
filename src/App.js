import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";

/**
 * Root layout of the app.
 * Header (logo + navigation), Main (page routes) and Footer
 * are rendered with semantic HTML landmarks.
 */
function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <Main />
      <Footer />
    </>
  );
}

export default App;
