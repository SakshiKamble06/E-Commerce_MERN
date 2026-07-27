import React, { useState } from "react";
import { toast } from "react-toastify";
import { Container, Card, Form, Button, Row, Col } from "react-bootstrap";
import api from "../api/axios.js";
import { useApp } from "../context/AppContext.jsx";
import { resolveImage } from "../utils/format.js";

const Profile = () => {
  const { user, fetchMe } = useApp();
  const [form, setForm] = useState({
    name: user?.name || "",
    contactNumber: user?.contactNumber || "",
    address: {
      houseNumber: user?.address?.houseNumber || "",
      area: user?.address?.area || "",
      city: user?.address?.city || "",
      state: user?.address?.state || "",
      country: user?.address?.country || "",
      pincode: user?.address?.pincode || "",
    },
  });
  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "" });
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await api.put("/api/users/updateProfile", form);
      await fetchMe();
      toast.success("Profile updated");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not update profile");
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword.length < 6) {
      toast.error("New password must be at least 6 characters");
      return;
    }
    setSavingPassword(true);
    try {
      await api.put("/api/auth/changePassword", pwForm);
      toast.success("Password changed");
      setPwForm({ currentPassword: "", newPassword: "" });
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not change password");
    } finally {
      setSavingPassword(false);
    }
  };

  const handlePhotoChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const fd = new FormData();
      fd.append("profileImage", file);
      await api.put("/api/users/uploadProfileImage", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      await fetchMe();
      toast.success("Profile photo updated");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not upload photo");
    } finally {
      setUploadingPhoto(false);
    }
  };

  if (!user) return null;

  return (
    <Container style={{ maxWidth: "800px" }} className="px-3 py-4 d-flex flex-column gap-4">
      <Card className="card-shadow border-0 p-4 d-flex flex-row align-items-center gap-3">
        <img
          src={user.profileImage ? resolveImage(user.profileImage) : "https://via.placeholder.com/80?text=+"}
          alt=""
          className="rounded-circle bg-light"
          style={{ width: "80px", height: "80px", objectFit: "cover" }}
        />
        <div>
          <p className="fw-semibold text-navy mb-0">{user.name}</p>
          <p className="text-muted small mb-1">{user.email}</p>
          <label className="text-link small hover-underline" style={{ cursor: "pointer" }}>
            {uploadingPhoto ? "Uploading..." : "Change photo"}
            <input type="file" accept="image/*" className="d-none" onChange={handlePhotoChange} disabled={uploadingPhoto} />
          </label>
        </div>
      </Card>

      <Form onSubmit={handleProfileSubmit}>
        <Card className="card-shadow border-0 p-4">
          <h5 className="fw-semibold text-navy border-bottom pb-3 mb-3">Personal Details</h5>
          <Row className="g-3">
            <Col sm={6}>
              <Form.Label className="small fw-medium">Name</Form.Label>
              <Form.Control
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              />
            </Col>
            <Col sm={6}>
              <Form.Label className="small fw-medium">Contact Number</Form.Label>
              <Form.Control
                value={form.contactNumber}
                onChange={(e) => setForm((f) => ({ ...f, contactNumber: e.target.value }))}
              />
            </Col>
            {Object.keys(form.address).map((key) => (
              <Col sm={6} key={key}>
                <Form.Label className="small fw-medium text-capitalize">{key}</Form.Label>
                <Form.Control
                  value={form.address[key]}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, address: { ...f.address, [key]: e.target.value } }))
                  }
                />
              </Col>
            ))}
          </Row>
          <Button type="submit" disabled={savingProfile} className="bg-navy border-0 small mt-4" style={{ width: "fit-content" }}>
            {savingProfile ? "Saving..." : "Save Changes"}
          </Button>
        </Card>
      </Form>

      <Form onSubmit={handlePasswordSubmit}>
        <Card className="card-shadow border-0 p-4">
          <h5 className="fw-semibold text-navy border-bottom pb-3 mb-3">Change Password</h5>
          <Row className="g-3">
            <Col sm={6}>
              <Form.Label className="small fw-medium">Current Password</Form.Label>
              <Form.Control
                type="password"
                value={pwForm.currentPassword}
                onChange={(e) => setPwForm((f) => ({ ...f, currentPassword: e.target.value }))}
              />
            </Col>
            <Col sm={6}>
              <Form.Label className="small fw-medium">New Password</Form.Label>
              <Form.Control
                type="password"
                value={pwForm.newPassword}
                onChange={(e) => setPwForm((f) => ({ ...f, newPassword: e.target.value }))}
              />
            </Col>
          </Row>
          <Button type="submit" disabled={savingPassword} className="bg-navy border-0 small mt-4" style={{ width: "fit-content" }}>
            {savingPassword ? "Updating..." : "Update Password"}
          </Button>
        </Card>
      </Form>
    </Container>
  );
};

export default Profile;
