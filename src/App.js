import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Users from "./components/Users";
import AddUser from "./components/AddUser";
import EditUser from "./components/EditUser";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="app-header">
          <div>
            <p className="eyebrow">React + JSON Server</p>
            <h1>User Manager</h1>
            <p className="subtitle">
              Create, view, edit, and delete users from a local JSON database.
            </p>
          </div>
          <Link to="/" className="header-link">
            View Users
          </Link>
        </header>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Users />} />
            <Route path="/add" element={<AddUser />} />
            <Route path="/edit/:id" element={<EditUser />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
