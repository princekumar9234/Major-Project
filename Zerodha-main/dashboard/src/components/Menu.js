import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../api";
import { getStoredUser, clearStoredUser, goToLogin, saveUser } from "../authStorage";

const Menu = () => {
  const navigate = useNavigate();
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [user, setUser] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const stored = getStoredUser();
    if (stored) setUser(stored);

    axios
      .get(`${API_BASE_URL}/auth/me`, { withCredentials: true })
      .then((res) => {
        setUser(res.data.user);
        saveUser(res.data.user);
      })
      .catch(() => {
        setUser(getStoredUser());
      });
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsProfileDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
    setIsProfileDropdownOpen(false);
  };

  const handleProfileClick = () => {
    if (!user) {
      goToLogin();
      return;
    }
    setIsProfileDropdownOpen((o) => !o);
  };

  const handleLogout = async () => {
    try {
      await axios.post(`${API_BASE_URL}/auth/logout`, {}, { withCredentials: true });
    } catch {
      /* session may be on another port */
    }
    clearStoredUser();
    setUser(null);
    goToLogin();
    setIsProfileDropdownOpen(false);
  };

  const initials = user
    ? `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase()
    : "GU";

  const displayName = user
    ? `${user.firstName} ${user.lastName?.[0] || ""}.`.trim()
    : "Guest";

  const userId = user
    ? String(user.id).slice(-6).toUpperCase()
    : "SIGN IN";

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
      <img src="logo.png" alt="Zerodha" style={{ width: "50px" }} />
      <div className="menus">
        <ul>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/"
              onClick={() => handleMenuClick(0)}
            >
              <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>
                Dashboard
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/orders"
              onClick={() => handleMenuClick(1)}
            >
              <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>
                Orders
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/holdings"
              onClick={() => handleMenuClick(2)}
            >
              <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>
                Holdings
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/positions"
              onClick={() => handleMenuClick(3)}
            >
              <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>
                Positions
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/funds"
              onClick={() => handleMenuClick(4)}
            >
              <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>
                Funds
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/apps"
              onClick={() => handleMenuClick(6)}
            >
              <p className={selectedMenu === 6 ? activeMenuClass : menuClass}>
                Apps
              </p>
            </Link>
          </li>
        </ul>
        <hr />

        <div className="profile-wrapper" ref={dropdownRef}>
          <div
            className="profile"
            onClick={handleProfileClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && handleProfileClick()}
            title={user ? "Account menu" : "Log in or sign up"}
          >
            <div className="avatar">{initials}</div>
            <p className="username">{userId}</p>
          </div>

          {user && isProfileDropdownOpen && (
            <div className="profile-dropdown">
              <div className="profile-dropdown-header">
                <strong>{displayName}</strong>
                <span style={{ fontSize: "0.8rem", color: "#888" }}>
                  {user.email}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  navigate("/profile");
                  handleMenuClick(-1);
                  setIsProfileDropdownOpen(false);
                }}
              >
                My Profile
              </button>
              <button
                type="button"
                onClick={() => {
                  navigate("/funds");
                  handleMenuClick(4);
                  setIsProfileDropdownOpen(false);
                }}
              >
                Funds
              </button>
              <button type="button" onClick={handleLogout}>
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;
