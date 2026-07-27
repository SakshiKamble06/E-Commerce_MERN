import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Container, Card, Form, Button } from "react-bootstrap";
import { useApp } from "../context/AppContext.jsx";

const Register = () => {
  const { register } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", contactNumber: "" });
  const [profileImage, setProfileImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(form.contactNumber)) {
      toast.error("Enter a valid 10-digit contact number");
      return;
    }

    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (profileImage) fd.append("profileImage", profileImage);

      await register(fd);
      toast.success("Account created — please sign in");
      navigate("/login");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container style={{ maxWidth: "400px" }} className="px-4 py-5">
      <Card className="card-shadow border p-4">
        <h3 className="fw-semibold text-navy mb-3">Create Account</h3>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label className="small fw-medium">Full Name</Form.Label>
            <Form.Control
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label className="small fw-medium">Email</Form.Label>
            <Form.Control
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label className="small fw-medium">Contact Number</Form.Label>
            <Form.Control
              required
              placeholder="10-digit mobile number"
              value={form.contactNumber}
              onChange={(e) => setForm((f) => ({ ...f, contactNumber: e.target.value }))}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label className="small fw-medium">Password</Form.Label>
            <Form.Control
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label className="small fw-medium">Profile Image (optional)</Form.Label>
            <Form.Control
              type="file"
              accept="image/png, image/jpeg, image/webp"
              onChange={(e) => setProfileImage(e.target.files[0])}
            />
          </Form.Group>
          <Button type="submit" disabled={loading} className="btn-cta rounded-pill w-100 border">
            {loading ? "Creating account..." : "Create your PureGlow account"}
          </Button>
        </Form>
      </Card>
      <div className="border-top mt-4 pt-3 text-center small">
        Already have an account?{" "}
        <Link to="/login" className="text-link hover-underline fw-medium">
          Sign in
        </Link>
      </div>
    </Container>
  );
};

export default Register;
