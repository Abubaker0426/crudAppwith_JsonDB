import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getUser, updateUser } from "../api";

function EditUser() {
  const { id } = useParams();
  const [user, setUser] = useState({ name: "", email: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchUser();
  }, [id]);

  const fetchUser = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await getUser(id);
      setUser(response.data);
    } catch (err) {
      setError("Unable to load user details.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      await updateUser(id, user);
      navigate("/");
    } catch (err) {
      setError("Unable to update user.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="panel form-panel">
      <div className="panel-head">
        <div>
          <p className="eyebrow">Update</p>
          <h2>Edit User</h2>
        </div>
        <Link className="secondary-btn" to="/">
          Back
        </Link>
      </div>

      {loading && <p className="status">Loading user...</p>}
      {error && <p className="status error">{error}</p>}

      {!loading && !error && (
        <form className="form-card" onSubmit={handleSubmit}>
          <label className="field">
            <span>Name</span>
            <input
              type="text"
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
              required
            />
          </label>

          <label className="field">
            <span>Email</span>
            <input
              type="email"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
              required
            />
          </label>

          <div className="card-actions">
            <button className="primary-btn" type="submit" disabled={loading}>
              Update User
            </button>
          </div>
        </form>
      )}
    </section>
  );
}

export default EditUser;
