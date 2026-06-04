import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { apiRequest } from "../../api";
import {
  clearStoredUser,
  goToDashboard,
  fetchCurrentUser,
} from "../../authStorage";

export default function Login() {
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    const init = async () => {
      if (searchParams.get("logout") === "1") {
        try {
          await apiRequest("/auth/logout", { method: "POST" });
        } catch {
          /* ignore */
        }
      }

      clearStoredUser();

      const existing = await fetchCurrentUser();
      if (existing && searchParams.get("logout") !== "1") {
        goToDashboard(existing);
        return;
      }

      setCheckingSession(false);
    };

    init();
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      clearStoredUser();

      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      goToDashboard(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (checkingSession) {
    return (
      <div className="container p-5 mb-5 text-center text-muted">
        Loading...
      </div>
    );
  }

  return (
    <div className="container p-5 mb-5" style={{ maxWidth: 480 }}>
      <h1 className="mb-3">Login</h1>
      <p className="text-muted">Sign in to your Zerodha account.</p>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary w-100 mb-3"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>

      <p className="text-center mb-0">
        New user? <Link to="/signup">Create account</Link>
      </p>
    </div>
  );
}
