import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function About() {
  return (
    <Container className="my-5">
      <h2 className="text-center fw-bold mb-4">About Us</h2>

      <Row className="align-items-center">
        <Col md={6} className="mb-4">
          <h4 className="fw-bold">Who We Are</h4>
          <p className="text-muted">
            ShopEase is a modern e-commerce platform designed to make online
            shopping simple, fast, and reliable. We bring together quality
            products from trusted brands, all in one place.
          </p>

          <h4 className="fw-bold mt-4">Our Mission</h4>
          <p className="text-muted">
            Our mission is to deliver a seamless shopping experience with
            affordable pricing, secure payments, and fast doorstep delivery.
          </p>
        </Col>

        <Col md={6}>
          <h4 className="fw-bold">Why Choose Us?</h4>
          <ul className="text-muted">
            <li>Wide range of quality products</li>
            <li>Trusted and verified sellers</li>
            <li>Secure and easy payments</li>
            <li>Fast delivery & easy returns</li>
            <li>24/7 customer support</li>
          </ul>
        </Col>
      </Row>
    </Container>
  );
}

export default About;
