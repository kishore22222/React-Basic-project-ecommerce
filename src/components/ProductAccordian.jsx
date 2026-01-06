import { useState } from "react";
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";

const faqData = [
  {
    question: "What is the quality of the products?",
    answer:
      "Every product listed on our platform goes through multiple quality checks before delivery. We focus on durability, comfort, and premium finishing to ensure long-lasting satisfaction. Our suppliers follow strict quality standards so you receive exactly what you see online.",
  },
  {
    question: "Do you offer Cash on Delivery?",
    answer:
      "Yes, we offer Cash on Delivery for selected locations across the country. This allows you to shop with confidence and pay only when the product reaches your doorstep. Additional online payment options are also available for faster checkout.",
  },
  {
    question: "What is your return and refund policy?",
    answer:
      "We provide a hassle-free 7-day return policy on most products. If you are not satisfied with your purchase, you can request a return easily from your account. Once the product is received and verified, the refund will be processed quickly.",
  },
  {
    question: "How long does delivery usually take?",
    answer:
      "Orders are typically delivered within 3 to 5 business days depending on your location. We work with reliable logistics partners to ensure safe and timely delivery. You will receive tracking updates to stay informed throughout the shipping process.",
  },
];


function ProductAccordion() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

return (
  <Container className="my-5 d-flex flex-column align-items-center">
    <h2 className="text-center fw-bold mb-4">
      Need Help? We’ve Got Answers
    </h2>

    {/* Accordion Wrapper */}
    <div style={{ maxWidth: "800px", width: "100%" }}>
      {faqData.map((item, index) => (
        <Card
          key={index}
          className="mb-3 shadow-sm border-0 rounded-5"
          style={{
            background: "linear-gradient(135deg, #f8f9fa, #ffffff)",
          }}
        >
          {/* HEADER */}
          <Card.Body
            className="d-flex justify-content-between align-items-center"
            style={{ cursor: "pointer" }}
            onClick={() => toggleAccordion(index)}
          >
            <h5 className="mb-0 fw-semibold">
              {item.question}
            </h5>

            {/* + / - */}
          <span
  style={{
    width: "40px",
    height: "40px",
    borderRadius: "50%",          // fully rounded
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
    fontWeight: "bold",
    background:
      activeIndex === index
        ? "linear-gradient(135deg, #667eea, #764ba2)"
        : "#e9ecef",
    color: activeIndex === index ? "#fff" : "#333",
    transition: "all 0.3s ease",
  }}
>
  {activeIndex === index ? "−" : "+"}
</span>

          </Card.Body>

          {/* CONTENT */}
          <div
            style={{
              maxHeight: activeIndex === index ? "220px" : "0px",
              overflow: "hidden",
              transition: "all 0.4s ease",
            }}
          >
            <Card.Body
              className="pt-0 text-muted"
              style={{
                opacity: activeIndex === index ? 1 : 0,
                transform:
                  activeIndex === index
                    ? "translateY(0)"
                    : "translateY(-10px)",
                transition: "all 0.4s ease",
              }}
            >
              {item.answer}
            </Card.Body>
          </div>
        </Card>
      ))}
    </div>
  </Container>
);

}

export default ProductAccordion;

