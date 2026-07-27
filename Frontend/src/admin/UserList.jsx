import { useEffect, useState } from "react";

import {
  getAllUsers,
  updateUserRole,
  updateUserStatus,
  deleteUser,
} from "../api/userApi";

import Loader from "../components/Loader";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await getAllUsers();

      setUsers(res.data.users);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleRole = async (id, role) => {
    try {
      await updateUserRole(id, { role });

      fetchUsers();
    } catch (error) {
      console.log(error);
    }
  };

  const handleStatus = async (id, status) => {
    try {
      await updateUserStatus(id, {
        isActive: status,
      });

      fetchUsers();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete user?")) return;

    try {
      await deleteUser(id);

      fetchUsers();
    } catch (error) {
      console.log(error);
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()),
  );

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="container-fluid">
      <h2 className="fw-bold mb-4">User Management</h2>

      <div className="card shadow p-3">
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Search user..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>Name</th>

                <th>Email</th>

                <th>Contact</th>

                <th>Role</th>

                <th>Status</th>

                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user._id}>
                  <td>
                    <div className="d-flex align-items-center">
                      <img
                        src={
                          user.profileImage
                            ? `http://localhost:5000${user.profileImage}`
                            : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                        }
                        width="40"
                        height="40"
                        className="rounded-circle me-2"
                      />

                      {user.name}
                    </div>
                  </td>

                  <td>{user.email}</td>

                  <td>{user.contactNumber}</td>

                  <td>
                    <select
                      className="form-select"
                      value={user.role}
                      onChange={(e) => handleRole(user._id, e.target.value)}
                    >
                      <option value="customer">Customer</option>

                      <option value="vendor">Vendor</option>

                      <option value="admin">Admin</option>
                    </select>
                  </td>

                  <td>
                    <button
                      className={`btn btn-sm ${
                        user.isActive ? "btn-success" : "btn-danger"
                      }`}
                      onClick={() => handleStatus(user._id, !user.isActive)}
                    >
                      {user.isActive ? "Active" : "Inactive"}
                    </button>
                  </td>

                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(user._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserList;
