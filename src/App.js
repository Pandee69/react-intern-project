import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

export default function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <nav className="navbar navbar-expand-lg navbar-dark bg-gradient-primary shadow-sm sticky-top">
          <div className="container">
            <Link className="navbar-brand fw-bold" to="/">
              <span className="brand-icon">⚛️</span> React Intern
            </Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/">Home</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/register">Register</Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        <div className="container py-5">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/account" element={<Account />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

function Home() {
  return (
    <div className="home-container text-center">
      <div className="row align-items-center">
        <div className="col-lg-8 mx-auto">
          <div className="welcome-section">
            <h1 className="display-4 fw-bold mb-3 gradient-text">Welcome to React Intern</h1>
            <p className="lead text-muted mb-5">Build your future with us. Create an account or login to explore.</p>
            <div className="cta-buttons">
              <Link to="/register" className="btn btn-primary btn-lg me-3 px-5">
                Get Started
              </Link>
              <Link to="/login" className="btn btn-outline-primary btn-lg px-5">
                Already have an account?
              </Link>
            </div>
          </div>
          <div className="mt-5 features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h5>Secure</h5>
              <p className="small text-muted">Your data is protected</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h5>Fast</h5>
              <p className="small text-muted">Quick registration</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h5>Modern</h5>
              <p className="small text-muted">Built with latest tech</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      const storedUser = JSON.parse(localStorage.getItem("user"));

      if (!storedUser || storedUser.email !== email || storedUser.password !== password) {
        setError("Invalid email or password.");
        setIsLoading(false);
        return;
      }
      setIsLoading(false);
      navigate("/account");
    }, 500);
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-5">
        <div className="auth-card">
          <div className="auth-header">
            <h2 className="mb-1">Welcome Back</h2>
            <p className="text-muted small">Sign in to your account</p>
          </div>

          {error && (
            <div className="alert alert-danger alert-dismissible fade show" role="alert">
              <strong>Login Failed</strong> {error}
              <button type="button" className="btn-close" onClick={() => setError("")}></button>
            </div>
          )}

          <div className="form-group mb-4">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control form-control-lg"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group mb-4">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control form-control-lg"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            className="btn btn-primary btn-lg w-100 mb-3" 
            onClick={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <><span className="spinner-border spinner-border-sm me-2"></span>Signing in...</>
            ) : (
              "Sign In"
            )}
          </button>

          <p className="text-center text-muted">
            Don't have an account? <Link to="/register" className="text-primary fw-bold">Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = () => {
    if (!form.name || !form.email || !form.password) {
      setError("All fields are required.");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      localStorage.setItem("user", JSON.stringify(form));
      setIsLoading(false);
      navigate("/login");
    }, 500);
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-5">
        <div className="auth-card">
          <div className="auth-header">
            <h2 className="mb-1">Create Account</h2>
            <p className="text-muted small">Join us today</p>
          </div>

          {error && (
            <div className="alert alert-danger alert-dismissible fade show" role="alert">
              <strong>Registration Failed</strong> {error}
              <button type="button" className="btn-close" onClick={() => setError("")}></button>
            </div>
          )}

          <div className="form-group mb-4">
            <label className="form-label">Full Name</label>
            <input
              name="name"
              className="form-control form-control-lg"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group mb-4">
            <label className="form-label">Email Address</label>
            <input
              name="email"
              type="email"
              className="form-control form-control-lg"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group mb-4">
            <label className="form-label">Password</label>
            <input
              name="password"
              type="password"
              className="form-control form-control-lg"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <button 
            className="btn btn-success btn-lg w-100 mb-3" 
            onClick={handleRegister}
            disabled={isLoading}
          >
            {isLoading ? (
              <><span className="spinner-border spinner-border-sm me-2"></span>Creating account...</>
            ) : (
              "Create Account"
            )}
          </button>

          <p className="text-center text-muted">
            Already have an account? <Link to="/login" className="text-primary fw-bold">Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function Account() {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const [user, setUser] = useState(storedUser || {});
  const [message, setMessage] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  const handleUpdate = () => {
    setIsUpdating(true);
    setTimeout(() => {
      localStorage.setItem("user", JSON.stringify(user));
      setMessage("Account updated successfully!");
      setIsUpdating(false);
      setTimeout(() => setMessage(""), 3000);
    }, 500);
  };

  if (!storedUser) {
    return (
      <div className="row justify-content-center">
        <div className="col-md-6 text-center">
          <div className="alert alert-warning mt-5" role="alert">
            <h4>Not Logged In</h4>
            <p>No user found. Please <Link to="/login">login</Link> to continue.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-7 col-lg-6">
        <div className="account-card">
          <div className="account-header">
            <div className="user-avatar">👤</div>
            <h2 className="mb-1">My Account</h2>
            <p className="text-muted">Update your profile information</p>
          </div>

          {message && (
            <div className="alert alert-success alert-dismissible fade show" role="alert">
              ✓ {message}
              <button type="button" className="btn-close" onClick={() => setMessage("")}></button>
            </div>
          )}

          <div className="form-group mb-4">
            <label className="form-label">Full Name</label>
            <input
              className="form-control form-control-lg"
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
            />
          </div>

          <div className="form-group mb-4">
            <label className="form-label">Email Address</label>
            <input
              className="form-control form-control-lg"
              type="email"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
            />
          </div>

          <div className="form-group mb-4">
            <label className="form-label">Password</label>
            <input
              className="form-control form-control-lg"
              type="password"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
            />
          </div>

          <div className="d-grid gap-2 d-sm-flex">
            <button 
              className="btn btn-primary btn-lg" 
              onClick={handleUpdate}
              disabled={isUpdating}
            >
              {isUpdating ? (
                <><span className="spinner-border spinner-border-sm me-2"></span>Updating...</>
              ) : (
                "Save Changes"
              )}
            </button>
            <button 
              className="btn btn-danger btn-lg" 
              onClick={() => navigate("/login")}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
