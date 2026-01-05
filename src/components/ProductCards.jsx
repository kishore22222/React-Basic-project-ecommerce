import { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function ProductCards() {
  const [products, setProducts] = useState([]);
  const [flippedId, setFlippedId] = useState(null);

  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.slice(0, 4)));
  }, []);

  const handleFlip = (id) => {
    setFlippedId(flippedId === id ? null : id);
  };

  return (
    <Container className="my-5">
      <h2 className="text-center fw-bold mb-4">Featured Products</h2>

      <Row className="g-4">
        {products.map((product) => (
          <Col md={6} key={product.id}>
            {/* Perspective */}
            <div style={{ perspective: "1200px" }}>
              {/* Flip container */}
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "440px",
                  transformStyle: "preserve-3d",
                  transition: "transform 0.7s ease",
                  transform:
                    flippedId === product.id
                      ? "rotateY(180deg)"
                      : "rotateY(0deg)",
                }}
              >
                {/* FRONT */}
                <Card
                  className="shadow"
                  style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    backfaceVisibility: "hidden",
                  }}
                >
                  <Card.Img
                    src={product.images[0]}
                    alt={product.title}
                    style={{
                      height: "260px",
                      objectFit: "cover",
                      cursor: "pointer",
                    }}
                    onClick={() => handleFlip(product.id)}
                  />
                  <Card.Body>
                    <Card.Title>{product.title}</Card.Title>
                    <Card.Text className="text-muted fs-5">
                      ₹ {product.price}
                    </Card.Text>
                  </Card.Body>
                </Card>

                {/* BACK */}
                <Card
                  className="shadow text-light"
                  style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    transform: "rotateY(180deg)",
                    backfaceVisibility: "hidden",
                    background:
                      "linear-gradient(135deg, #667eea, #764ba2)",
                  }}
                >
                  <Card.Body
                    style={{
                      opacity: flippedId === product.id ? 1 : 0,
                      transform:
                        flippedId === product.id
                          ? "translateY(0)"
                          : "translateY(20px)",
                      transition: "all 0.6s ease",
                    }}
                  >
                    <h3 className="fw-bold mb-3">
                      {product.title}
                    </h3>

                    <p style={{ fontSize: "16px", lineHeight: "1.6" }}>
                      {product.description}
                    </p>

                    <p className="fs-4 fw-bold mt-3">
                      ₹ {product.price}
                    </p>

                    <p className="fs-6 opacity-75">
                      Category: {product.category.name}
                    </p>

                    <p
                      className="mt-3"
                      style={{ cursor: "pointer", opacity: 0.8 }}
                      onClick={() => handleFlip(product.id)}
                    >
                      Click image area again to flip back
                    </p>
                  </Card.Body>
                </Card>
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default ProductCards;




