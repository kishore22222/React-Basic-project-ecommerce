import { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Spinner from "react-bootstrap/Spinner";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load products");
        setLoading(false);
      });
  }, []);

  return (
    <Container className="my-5">
      <h2 className="text-center fw-bold mb-4">All Products</h2>

      {/* Loading */}
      {loading && (
        <div className="text-center">
          <Spinner animation="border" />
        </div>
      )}

      {/* Error */}
      {error && <p className="text-center text-danger">{error}</p>}

      {/* Products */}
      <Row className="g-4">
        {products.map((product) => (
          <Col lg={4} md={6} sm={12} key={product.id}>
            <Card className="h-100 shadow">
              <Card.Img
                variant="top"
                src={product.images?.[0]}
                alt={product.title}
                style={{
                  height: "220px",
                  objectFit: "contain",
                  padding: "10px",
                }}
              />
              <Card.Body>
                <Card.Title className="fs-6">
                  {product.title}
                </Card.Title>
                <Card.Text className="fw-bold">
                  ₹ {product.price}
                </Card.Text>
                <Card.Text className="text-muted">
                  {product.category?.name}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Products;
