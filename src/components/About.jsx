import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";

function About() {
  return (
    <>
      {/* HERO SECTION */}
      <div
        style={{
          background: "linear-gradient(135deg, #667eea, #764ba2)",
          padding: "100px 0",
          color: "#fff",
        }}
      >
        <Container className="text-center">
          <Badge bg="light" text="dark" className="mb-3 px-3 py-2">
            ABOUT US
          </Badge>
          <h1 className="fw-bold mb-3">
            We’re Redefining Online Shopping
          </h1>
          <p style={{ maxWidth: "700px", margin: "0 auto", opacity: 0.9 }}>
            ShopEase is a modern e-commerce platform built to deliver seamless,
            secure, and enjoyable shopping experiences for everyone.
          </p>
        </Container>
      </div>

      {/* WHO WE ARE */}
      <Container className="my-5">
        <Row className="align-items-center g-5">
          <Col md={6}>
            <h2 className="fw-bold mb-3">Who We Are</h2>
            <p className="text-muted">
              We are a customer-focused e-commerce platform designed to make
              online shopping simple, reliable, and transparent. Every feature
              is built with usability and trust at its core.
            </p>
            <p className="text-muted">
              From carefully curated products to fast delivery and easy returns,
              our goal is to remove friction from online shopping.
            </p>
          </Col>

          <Col md={6}>
            <Card
              className="border-0 shadow"
              style={{
                borderRadius: "24px",
                padding: "30px",
                background:
                  "linear-gradient(135deg, #f8f9fa, #ffffff)",
              }}
            >
              <h4 className="fw-bold mb-3">Our Core Values</h4>
              <ul className="text-muted mb-0" style={{ lineHeight: "1.8" }}>
                <li>Customer-first mindset</li>
                <li>Quality over quantity</li>
                <li>Secure & transparent systems</li>
                <li>Continuous innovation</li>
              </ul>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* STATS SECTION */}
      <div
        style={{
          background: "#f5f7fa",
          padding: "80px 0",
        }}
      >
        <Container>
          <Row className="text-center g-4">
            {[
              { value: "10K+", label: "Happy Customers" },
              { value: "500+", label: "Products" },
              { value: "99.9%", label: "Uptime" },
              { value: "24/7", label: "Support" },
            ].map((item, index) => (
              <Col md={3} sm={6} key={index}>
                <Card
                  className="border-0 shadow-sm h-100"
                  style={{
                    borderRadius: "22px",
                    padding: "30px",
                  }}
                >
                  <h2 className="fw-bold">{item.value}</h2>
                  <p className="text-muted mb-0">{item.label}</p>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>

      {/* MISSION & VISION */}
      <Container className="my-5">
        <Row className="g-4">
          <Col md={6}>
            <Card
              className="h-100 border-0 shadow"
              style={{ borderRadius: "24px", padding: "35px" }}
            >
              <h3 className="fw-bold mb-3">Our Mission</h3>
              <p className="text-muted">
                To simplify e-commerce by building platforms that are reliable,
                scalable, and easy to use — empowering customers and businesses
                alike.
              </p>
            </Card>
          </Col>

          <Col md={6}>
            <Card
              className="h-100 border-0 shadow"
              style={{ borderRadius: "24px", padding: "35px" }}
            >
              <h3 className="fw-bold mb-3">Our Vision</h3>
              <p className="text-muted">
                To become a trusted digital marketplace where technology,
                transparency, and customer satisfaction come together.
              </p>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* CTA SECTION */}
      <div
        style={{
          background: "linear-gradient(135deg, #232526, #414345)",
          padding: "80px 0",
          color: "#fff",
        }}
      >
        <Container className="text-center">
          <h2 className="fw-bold mb-3">
            Join Us on This Journey
          </h2>
          <p style={{ maxWidth: "600px", margin: "0 auto", opacity: 0.85 }}>
            Whether you’re a customer, creator, or collaborator — we’re excited
            to build the future of e-commerce together.
          </p>
        </Container>
      </div>
    </>
  );
}

export default About;

