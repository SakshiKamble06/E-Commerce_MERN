import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { useApp } from "../context/AppContext.jsx";

const Login = () => {
  const { login } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success("Welcome back!");
      navigate(location.state?.from?.pathname || "/");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container style={{ maxWidth: "400px" }} className="px-4 py-5">
      <Card className="card-shadow border p-4">
        <h3 className="fw-semibold text-navy mb-3">Sign In</h3>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label className="small fw-medium">Email</Form.Label>
            <Form.Control
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label className="small fw-medium">Password</Form.Label>
            <Form.Control
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            />
          </Form.Group>
          <Link to="/forgot-password" className="text-link small hover-underline d-inline-block mb-3">
            Forgot your password?
          </Link>
          <Button type="submit" disabled={loading} className="btn-cta rounded-pill w-100 border">
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </Form>
        <p className="text-muted mt-3 mb-0" style={{ fontSize: "12px" }}>
          By signing in, you agree to PureGlow's Conditions of Use and Privacy Notice.
        </p>
      </Card>
      <div className="border-top mt-4 pt-3 text-center small">
        New to PureGlow?{" "}
        <Link to="/register" className="text-link hover-underline fw-medium">
          Create your account
        </Link>
      </div>

      <Alert variant="light" className="mt-4 border small mb-0">
        <b>Testing admin or vendor access?</b>
        <ul className="mb-0 mt-2 ps-3">
          <li>Admin: sign in with the account printed in your backend console when you ran <code>seedProducts.js</code>.</li>
          <li>Vendor: register a normal account, then have an admin promote it from Admin Dashboard → Users.</li>
        </ul>
      </Alert>
    </Container>
  );
};

export default Login;
