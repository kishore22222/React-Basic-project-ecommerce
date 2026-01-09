import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";

import AppNavbar from "./components/AppNavbar";
import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";

import Hero from "./components/Hero";
import AppCarousel from "./components/AppCarousel";
import ProductCards from "./components/ProductCards";
import ContactForm from "./components/ContactForm";
import Products from "./components/Products";
import About from "./components/About";

function App() {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={
        darkMode
          ? "bg-dark text-light min-vh-100"
          : "bg-light text-dark min-vh-100"
      }
    >
      <AppNavbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <AppCarousel />
              <ProductCards />
              <ContactForm />
            </>
          }
        />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;



