import React, { useState } from "react";
import { Container, Form, Button, Row, Col } from "react-bootstrap";
import { toast } from "react-toastify";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    // This is a demo store — there's no ticketing backend wired up yet,
    // so we just acknowledge the submission.
    toast.success("Thanks — we'll get back to you within 1–2 business days.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <Container style={{ maxWidth: "700px" }} className="px-4 py-5">
      <h2 className="fw-semibold text-navy mb-2">Help Center</h2>
      <p className="text-secondary mb-4">
        Questions about an order, a product, or anything else — send us a note.
      </p>
      <Form onSubmit={handleSubmit}>
        <Row className="g-3 mb-3">
          <Col sm={6}>
            <Form.Label className="small fw-medium">Name</Form.Label>
            <Form.Control
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
          </Col>
          <Col sm={6}>
            <Form.Label className="small fw-medium">Email</Form.Label>
            <Form.Control
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            />
          </Col>
        </Row>
        <Form.Group className="mb-3">
          <Form.Label className="small fw-medium">Message</Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            required
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          />
        </Form.Group>
        <Button type="submit" className="btn-cta rounded-pill px-4 border">
          Send Message
        </Button>
      </Form>
    </Container>
  );
};

export default Contact;
