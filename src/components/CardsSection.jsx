import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function CardsSection() {
  return (
    <div className="bg-light py-5">
      <Container>
        <h2 className="text-center mb-4 fw-bold">Our Features</h2>

        <Row className="g-4">
          {["Speed", "Design", "Security", "Support"].map((item, index) => (
            <Col md={3} sm={6} key={index}>
              <Card className="h-100 shadow text-center">
                <Card.Body>
                  <Card.Title>{item}</Card.Title>
                  <Card.Text>
                    We provide excellent {item.toLowerCase()} for your projects.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}

export default CardsSection;
