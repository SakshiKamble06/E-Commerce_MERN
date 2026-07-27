import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Card, Table, Form, Badge, Button } from "react-bootstrap";
import api from "../../api/axios.js";
import Loader from "../../components/Loader.jsx";
import { useApp } from "../../context/AppContext.jsx";

const ROLE_VARIANT = {
  admin: "dark",
  vendor: "info",
  customer: "secondary",
};

const AdminUsers = () => {
  const { user: currentUser } = useApp();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api
      .get("/api/users/getAllUsers")
      .then(({ data }) => setUsers(data.users || []))
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const updateRole = async (userId, role) => {
    try {
      await api.put(`/api/users/updateRole/${userId}`, { role });
      toast.success("Role updated");
      load();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not update role");
    }
  };

  const toggleStatus = async (u) => {
    try {
      await api.put(`/api/users/updateStatus/${u._id}`, { isActive: !u.isActive });
      load();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not update status");
    }
  };

  const handleDelete = async (u) => {
    if (!window.confirm(`Delete user "${u.name}"? This cannot be undone.`)) return;
    try {
      await api.delete(`/api/users/deleteUser/${u._id}`);
      toast.success("User deleted");
      load();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not delete user");
    }
  };

  return (
    <Card className="card-shadow border-0 p-4">
      <h5 className="fw-semibold text-navy mb-1">Users ({users.length})</h5>
      <p className="text-muted small mb-3">
        Promote a customer to <b>vendor</b> here to give them access to the Vendor Dashboard.
      </p>

      {loading ? (
        <Loader />
      ) : (
        <div className="table-responsive">
          <Table hover className="align-middle small">
            <thead>
              <tr className="text-muted">
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th style={{ width: "160px" }}>Change Role</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <Badge bg={ROLE_VARIANT[u.role] || "secondary"} className="text-capitalize">{u.role}</Badge>
                  </td>
                  <td>
                    <span className={u.isActive ? "text-success" : "text-price"}>
                      {u.isActive ? "Active" : "Disabled"}
                    </span>
                  </td>
                  <td>
                    <Form.Select
                      size="sm"
                      value={u.role}
                      disabled={u._id === currentUser?._id}
                      onChange={(e) => updateRole(u._id, e.target.value)}
                    >
                      <option value="customer">Customer</option>
                      <option value="vendor">Vendor</option>
                      <option value="admin">Admin</option>
                    </Form.Select>
                  </td>
                  <td className="text-end">
                    <Button
                      size="sm"
                      variant="outline-secondary"
                      className="me-2"
                      disabled={u._id === currentUser?._id}
                      onClick={() => toggleStatus(u)}
                    >
                      {u.isActive ? "Disable" : "Enable"}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline-danger"
                      disabled={u._id === currentUser?._id}
                      onClick={() => handleDelete(u)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr><td colSpan={6} className="text-center text-muted py-4">No users yet.</td></tr>
              )}
            </tbody>
          </Table>
        </div>
      )}
    </Card>
  );
};

export default AdminUsers;
