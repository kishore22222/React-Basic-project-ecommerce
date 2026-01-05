import Container from "react-bootstrap/Container";
import "./AppCarousel.css";

// import logos
import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";
import logo3 from "../assets/logo3.png";
import logo4 from "../assets/logo4.png";
import logo5 from "../assets/logo5.png";
import logo6 from "../assets/logo6.png";
import logo7 from "../assets/logo7.png";
import logo8 from "../assets/logo8.jpg";
import logo9 from "../assets/logo9.png";
import logo10 from "../assets/logo10.png";

const logos = [
  logo1,
  logo2,
  logo3,
  logo4,
  logo5,
  logo6,
  logo7,
  logo8,
  logo9,
  logo10,
];

function AppCarousel() {
  return (
    <Container className="my-5">
      <div className="marquee">
        <div className="marquee-content">
          {[...logos, ...logos].map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt="brand"
              className="marquee-logo"
            />
          ))}
        </div>
      </div>
    </Container>
  );
}

export default AppCarousel;



