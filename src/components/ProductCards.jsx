import { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Spinner from "react-bootstrap/Spinner";

function ProductCards() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/products?offset=0&limit=4")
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
    <div className="bg-light py-5">
      <Container>
        <h2 className="text-center fw-bold mb-4">Products</h2>

        {/* Loading */}
        {loading && (
          <div className="text-center">
            <Spinner animation="border" />
          </div>
        )}

        {/* Error */}
        {error && <p className="text-center text-danger">{error}</p>}

        {/* Cards */}
        <Row className="g-4">
          {products.map((product) => (
            <Col lg={6} md={6} sm={12} key={product.id}>
              <Card className="h-100 shadow d-flex flex-row p-3">
                <Card.Img
                  src={product.images?.[0]}
                  alt={product.title}
                  style={{
                    width: "200px",
                    objectFit: "contain",
                  }}
                />

                <Card.Body>
                  <Card.Title>{product.title}</Card.Title>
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
    </div>
  );
}

export default ProductCards;

