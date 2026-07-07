import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { addUser } from "../api";

function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      await addUser({ name, email });
      navigate("/");
    } catch (err) {
      setError("Unable to add user. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="panel form-panel">
      <div className="panel-head">
        <div>
          <p className="eyebrow">Create</p>
          <h2>Add New User</h2>
        </div>
        <Link className="secondary-btn" to="/">
          Back
        </Link>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        <label className="field">
          <span>Name</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter full name"
            required
          />
        </label>

        <label className="field">
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email address"
            required
          />
        </label>

        {error && <p className="status error">{error}</p>}

        <div className="card-actions">
          <button className="primary-btn" type="submit" disabled={loading}>
            {loading ? "Saving..." : "Add User"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddUser;
