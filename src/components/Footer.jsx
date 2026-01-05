import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-4 mt-5">
      <Container>
        <Row className="gy-4">
          
          {/* Column 1 */}
          <Col md={3}>
            <h5 className="fw-bold mb-3">ShopEase</h5>
            <p className="text-muted">
              Your one-stop destination for quality products, best prices,
              and fast delivery.
            </p>
          </Col>

          {/* Column 2 */}
          <Col md={3}>
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2">Home</li>
              <li className="mb-2">Products</li>
              <li className="mb-2">About Us</li>
              <li className="mb-2">Contact</li>
            </ul>
          </Col>

          {/* Column 3 */}
          <Col md={3}>
            <h5 className="fw-bold mb-3">Customer Service</h5>
            <ul className="list-unstyled">
              <li className="mb-2">FAQs</li>
              <li className="mb-2">Shipping & Returns</li>
              <li className="mb-2">Privacy Policy</li>
              <li className="mb-2">Terms & Conditions</li>
            </ul>
          </Col>

          {/* Column 4 */}
          <Col md={3}>
            <h5 className="fw-bold mb-3">Contact</h5>
            <p className="mb-1">📍 Chennai, India</p>
            <p className="mb-1">📞 +91 98765 43210</p>
            <p className="mb-1">✉️ support@shopease.com</p>
          </Col>

        </Row>

        {/* Bottom row */}
        <hr className="border-secondary mt-4" />

        <div className="text-center text-muted">
          © {new Date().getFullYear()} ShopEase. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}

export default Footer;

