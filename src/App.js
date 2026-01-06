import { Routes, Route } from "react-router-dom";

import AppNavbar from "./components/AppNavbar";
import Hero from "./components/Hero";
import AppCarousel from "./components/AppCarousel";
import ProductCards from "./components/ProductCards";
import ProductAccordian from "./components/ProductAccordian";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

import Products from "./components/Products";
import About from "./components/About";

function App() {
  return (
    <>
      {/* Navbar stays on all pages */}
      <AppNavbar />

      {/* Page Routes */}
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <AppCarousel />
              <ProductCards />
              <ProductAccordian />
              <ContactForm />
            </>
          }
        />

        {/* Products Page */}
        <Route path="/products" element={<Products />} />

        {/* About Page */}
        <Route path="/about" element={<About />} />
      </Routes>

      {/* Footer stays on all pages */}
      <Footer />
    </>
  );
}

export default App;


