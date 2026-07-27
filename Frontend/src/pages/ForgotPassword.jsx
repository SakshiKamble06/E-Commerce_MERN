import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Container, Card, Form, Button } from "react-bootstrap";
import api from "../api/axios.js";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/api/auth/forgotPassword", { email });
      toast.success("OTP sent to your email");
      navigate("/reset-password", { state: { email } });
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not send OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container style={{ maxWidth: "400px" }} className="px-4 py-5">
      <Card className="card-shadow border p-4">
        <h3 className="fw-semibold text-navy mb-2">Forgot Password</h3>
        <p className="small text-secondary mb-3">
          Enter your account email and we'll send you a 6-digit OTP to reset your password.
        </p>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label className="small fw-medium">Email</Form.Label>
            <Form.Control
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Group>
          <Button type="submit" disabled={loading} className="btn-cta rounded-pill w-100 border">
            {loading ? "Sending OTP..." : "Send OTP"}
          </Button>
        </Form>
      </Card>
      <div className="border-top mt-4 pt-3 text-center small">
        <Link to="/login" className="text-link hover-underline">Back to Sign In</Link>
      </div>
    </Container>
  );
};

export default ForgotPassword;
