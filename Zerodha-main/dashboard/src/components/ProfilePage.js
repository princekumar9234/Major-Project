import React, { useEffect, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../api";
import { getStoredUser, clearStoredUser, goToLogin } from "../authStorage";

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const stored = getStoredUser();
    if (stored) setUser(stored);

    axios
      .get(`${API_BASE_URL}/auth/me`, { withCredentials: true })
      .then((res) => setUser(res.data.user))
      .catch(() => {
        if (!getStoredUser()) setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!loading && !user) {
      goToLogin();
    }
  }, [loading, user]);

  const handleLogout = async () => {
    try {
      await axios.post(`${API_BASE_URL}/auth/logout`, {}, { withCredentials: true });
    } catch {
      /* ignore */
    }
    clearStoredUser();
    setUser(null);
    goToLogin();
  };

  if (loading) return <p>Loading profile...</p>;

  if (!user) {
    return <p>Redirecting to login...</p>;
  }

  const initials =
    (user.firstName?.[0] || "") + (user.lastName?.[0] || "") || "U";

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-avatar-lg">{initials.toUpperCase()}</div>
        <h3>
          {user.firstName} {user.lastName}
        </h3>
        <p className="text-muted">{user.email}</p>
      </div>

      <div className="profile-details">
        <div className="data">
          <p>User ID</p>
          <p className="imp">{String(user.id).slice(-8).toUpperCase()}</p>
        </div>
        <div className="data">
          <p>Account status</p>
          <p className="imp profit">Active</p>
        </div>
        <div className="data">
          <p>Segment</p>
          <p className="imp">Equity, F&O</p>
        </div>
      </div>

      {error && <p style={{ color: "#d32f2f" }}>{error}</p>}

      <button type="button" className="btn btn-blue" onClick={handleLogout}>
        Log out
      </button>
    </div>
  );
};

export default ProfilePage;
