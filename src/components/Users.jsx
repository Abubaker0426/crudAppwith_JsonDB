import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getUsers, deleteUser } from "../api";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await getUsers();
      setUsers(response.data || []);
    } catch (err) {
      setError("Unable to load users. Make sure the JSON server is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    try {
      await deleteUser(id);
      fetchUsers();
    } catch (err) {
      setError("Unable to delete user.");
    }
  };

  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <p className="eyebrow">Overview</p>
          <h2>User List</h2>
        </div>
        <button className="primary-btn" onClick={() => navigate("/add")}>
          + Add User
        </button>
      </div>

      {loading && <p className="status">Loading users...</p>}
      {error && <p className="status error">{error}</p>}
      {!loading && !error && users.length === 0 && (
        <p className="status">No users found yet. Add one to begin.</p>
      )}

      <div className="card-grid">
        {users.map((user) => (
          <article key={user.id} className="user-card">
            <div className="user-avatar">{user.name?.charAt(0).toUpperCase() || "U"}</div>
            <div className="user-details">
              <h3>{user.name}</h3>
              <p>{user.email}</p>
            </div>
            <div className="card-actions">
              <Link className="secondary-btn" to={`/edit/${user.id}`}>
                Edit
              </Link>
              <button className="danger-btn" onClick={() => handleDelete(user.id)}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Users;
