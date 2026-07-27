import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { Container, Card, Form, Button } from "react-bootstrap";
import api from "../api/axios.js";

const ResetPassword = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      await api.post("/api/auth/resetPassword", { token: otp, password });
      toast.success("Password reset successful — please sign in");
      navigate("/login");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not reset password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container style={{ maxWidth: "400px" }} className="px-4 py-5">
      <Card className="card-shadow border p-4">
        <h3 className="fw-semibold text-navy mb-2">Reset Password</h3>
        <p className="small text-secondary mb-3">
          {location.state?.email
            ? `Enter the OTP sent to ${location.state.email} along with your new password.`
            : "Enter the OTP from your email along with your new password."}
        </p>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label className="small fw-medium">OTP</Form.Label>
            <Form.Control
              required
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="6-digit code"
              style={{ letterSpacing: "4px" }}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label className="small fw-medium">New Password</Form.Label>
            <Form.Control
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label className="small fw-medium">Confirm New Password</Form.Label>
            <Form.Control
              type="password"
              required
              minLength={6}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </Form.Group>
          <Button type="submit" disabled={loading} className="btn-cta rounded-pill w-100 border">
            {loading ? "Resetting..." : "Reset Password"}
          </Button>
        </Form>
      </Card>
      <div className="border-top mt-4 pt-3 text-center small">
        <Link to="/forgot-password" className="text-link hover-underline">Didn't get a code? Resend</Link>
        <span className="mx-2 text-muted">|</span>
        <Link to="/login" className="text-link hover-underline">Back to Sign In</Link>
      </div>
    </Container>
  );
};

export default ResetPassword;
