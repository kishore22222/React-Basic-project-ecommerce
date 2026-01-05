import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import { useEffect, useState } from "react";
import HeroBg from '../assets/hero.jpg';

function Hero() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 200);
  }, []);

  return (
    <div className=" text-white min-vh-100 d-flex align-items-center "
     style={{
        backgroundImage: `url(${HeroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}>
      <Container
        className="text-center"
        style={{
          transform: show ? "translateY(0)" : "translateY(-50px)",
          opacity: show ? 1 : 0,
          transition: "all 1.2s ease"
        }}
      >
        <h1 className="display-3 fw-bold">
         Everything You Love. One Click Away.
        </h1>

        <p className="lead mt-4">
          From fashion to electronics, shop the latest trends with confidence and convenience.
        </p>

        <Button variant="light" size="lg" className="mt-4 px-4">
         Shop Now
        </Button>
      </Container>
    </div>
  );
}

export default Hero;


