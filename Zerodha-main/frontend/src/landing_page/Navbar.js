import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  fetchCurrentUser,
  clearStoredUser,
  logoutUser,
  DASHBOARD_URL,
} from "../authStorage";

function Navbar() {
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/signup";

  useEffect(() => {
    let cancelled = false;

    const loadUser = async () => {
      if (isAuthPage) {
        clearStoredUser();
        setUser(null);
        return;
      }

      const current = await fetchCurrentUser();
      if (!cancelled) setUser(current);
    };

    loadUser();
    return () => {
      cancelled = true;
    };
  }, [location.pathname, isAuthPage]);

  const initials = user
    ? `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase()
    : null;

  return (
    <nav
      className="navbar navbar-expand-lg border-bottom"
      style={{ backgroundColor: "#FFF" }}
    >
      <div className="container p-2">
        <Link className="navbar-brand" to="/">
          <img
            src={`${process.env.PUBLIC_URL}/media/images/logo.svg`}
            style={{ width: "25%" }}
            alt="Zerodha"
          />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
            <li className="nav-item">
              <NavLink className="nav-link" to="/about">
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/product">
                Product
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/pricing">
                Pricing
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/support">
                Support
              </NavLink>
            </li>
            <li className="nav-item">
              <a
                className="nav-link"
                href={DASHBOARD_URL}
                target="_blank"
                rel="noreferrer"
              >
                Dashboard
              </a>
            </li>
            <li className="nav-item ms-2 navbar-profile-wrap">
              {user && !isAuthPage ? (
                <>
                  <button
                    type="button"
                    className="navbar-profile-btn"
                    onClick={() => setMenuOpen((o) => !o)}
                    title={`${user.firstName} ${user.lastName}`}
                  >
                    <span className="navbar-profile-avatar">{initials}</span>
                    <span className="navbar-profile-name">{user.firstName}</span>
                  </button>
                  {menuOpen && (
                    <div className="navbar-profile-menu">
                      <a href={DASHBOARD_URL}>Open Dashboard</a>
                      <button type="button" onClick={logoutUser}>
                        Log out
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to="/login"
                  className="navbar-profile-btn"
                  title="Log in or sign up"
                >
                  <span className="navbar-profile-avatar">👤</span>
                  <span className="navbar-profile-name">Sign in</span>
                </Link>
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
