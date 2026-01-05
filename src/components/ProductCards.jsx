import { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function ProductCards() {
  const [products, setProducts] = useState([]);
  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.slice(0, 4))); // limit cards
  }, []);

  return (
    <Container className="my-5">
      <h2 className="text-center fw-bold mb-4">Featured Products</h2>

      <Row className="g-4">
        {products.map((product) => (
          <Col md={6} key={product.id}>
            <Card
              className="h-100 shadow"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                transition: "all 0.3s ease",
                transform:
                  hoveredId === product.id
                    ? "translateY(-10px)"
                    : "translateY(0)",
              }}
            >
              <Card.Img
                variant="top"
                src={product.images[0]}
                style={{ height: "250px", objectFit: "cover" }}
              />

              <Card.Body>
                <Card.Title>{product.title}</Card.Title>
                <Card.Text className="text-muted">
                  ₹ {product.price}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default ProductCards;


