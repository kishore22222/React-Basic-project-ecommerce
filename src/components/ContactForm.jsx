import { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";

function ContactForm() {
  const [validated, setValidated] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleSubmit = (event) => {
    const form = event.currentTarget;
    event.preventDefault();

    if (form.checkValidity() === false) {
      event.stopPropagation();
    } else {
      alert("Form submitted successfully!");
    }

    setValidated(true);
  };

  return (
    <Container className="d-flex justify-content-center align-items-center my-5">
      <Card
        className="shadow p-4"
        style={{
          maxWidth: "500px",
          width: "100%",
          transition: "all 0.3s ease",
          transform: hovered ? "translateY(-10px)" : "translateY(0)",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <Card.Body>
          <h3 className="text-center mb-4 fw-bold">Contact Us</h3>

          <Form noValidate validated={validated} onSubmit={handleSubmit}>
            {/* Name */}
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                required
                type="text"
                placeholder="Enter your name"
              />
              <Form.Control.Feedback type="invalid">
                Name is required
              </Form.Control.Feedback>
            </Form.Group>

            {/* Email */}
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                required
                type="email"
                placeholder="Enter your email"
              />
              <Form.Control.Feedback type="invalid">
                Enter a valid email
              </Form.Control.Feedback>
            </Form.Group>

            {/* Message */}
            <Form.Group className="mb-3">
              <Form.Label>Message</Form.Label>
              <Form.Control
                required
                as="textarea"
                rows={3}
                placeholder="Enter your message"
              />
              <Form.Control.Feedback type="invalid">
                Message is required
              </Form.Control.Feedback>
            </Form.Group>

            <div className="text-center">
              <Button type="submit" className="px-4">
                Submit
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default ContactForm;



