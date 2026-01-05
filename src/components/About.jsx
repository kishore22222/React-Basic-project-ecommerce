import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";

function About() {
  return (
    <Container className="my-5">
      {/* HERO INTRO */}
      <div className="text-center mb-5">
        <Badge bg="dark" className="mb-3 px-3 py-2">
          ABOUT US
        </Badge>
        <h1 className="fw-bold">Building the Future of Online Shopping</h1>
        <p className="text-muted mt-3">
          We design seamless, secure, and scalable e-commerce experiences that
          connect people with the products they love.
        </p>
      </div>

      {/* WHO WE ARE */}
      <Row className="align-items-center mb-5">
        <Col md={6} className="mb-4">
          <h3 className="fw-bold mb-3">Who We Are</h3>
          <p className="text-muted">
            ShopEase is a modern e-commerce platform focused on simplicity,
            performance, and trust. We believe shopping online should be fast,
            transparent, and enjoyable.
          </p>
          <p className="text-muted">
            From curated products to smooth checkout experiences, every detail
            is built with users in mind.
          </p>
        </Col>

        <Col md={6}>
          <Card className="shadow p-4 border-0">
            <h5 className="fw-bold mb-3">Our Core Values</h5>
            <ul className="text-muted mb-0">
              <li>Customer-first mindset</li>
              <li>Quality over quantity</li>
              <li>Secure & reliable systems</li>
              <li>Continuous innovation</li>
            </ul>
          </Card>
        </Col>
      </Row>

      {/* STATS SECTION */}
      <Row className="text-center mb-5">
        {[
          { number: "10K+", label: "Happy Customers" },
          { number: "500+", label: "Products" },
          { number: "99.9%", label: "Uptime" },
          { number: "24/7", label: "Support" },
        ].map((item, index) => (
          <Col md={3} sm={6} className="mb-4" key={index}>
            <Card className="shadow-sm h-100 border-0">
              <Card.Body>
                <h2 className="fw-bold">{item.number}</h2>
                <p className="text-muted mb-0">{item.label}</p>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* MISSION & VISION */}
      <Row className="mb-5">
        <Col md={6} className="mb-4">
          <Card className="h-100 shadow border-0 p-4">
            <h4 className="fw-bold mb-3">Our Mission</h4>
            <p className="text-muted">
              To simplify e-commerce by delivering reliable, user-friendly,
              and scalable shopping platforms that empower businesses and
              customers alike.
            </p>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="h-100 shadow border-0 p-4">
            <h4 className="fw-bold mb-3">Our Vision</h4>
            <p className="text-muted">
              To become a trusted digital marketplace where technology,
              transparency, and customer satisfaction come together.
            </p>
          </Card>
        </Col>
      </Row>

      {/* CALL TO ACTION */}
      <Card className="text-center shadow border-0 p-5 bg-dark text-light">
        <h3 className="fw-bold mb-3">Let’s Build Something Amazing</h3>
        <p className="mb-0">
          Whether you’re a customer, creator, or collaborator — we’re excited
          to have you on this journey.
        </p>
      </Card>
    </Container>
  );
}

export default About;

