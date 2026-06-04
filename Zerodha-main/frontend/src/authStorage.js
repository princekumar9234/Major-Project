import { apiRequest } from "./api";

const USER_KEY = "zerodhaUser";

export function saveUser(user) {
  if (user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearStoredUser() {
  localStorage.removeItem(USER_KEY);
}

export const DASHBOARD_URL =
  process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001";

export function goToDashboard(user) {
  if (user) {
    saveUser(user);
    const encoded = encodeURIComponent(btoa(JSON.stringify(user)));
    window.location.href = `${DASHBOARD_URL}?user=${encoded}`;
  } else {
    window.location.href = DASHBOARD_URL;
  }
}

export function goToLoginAfterLogout() {
  clearStoredUser();
  window.location.href = "/login?logout=1";
}

/** Verify session with backend; never trust stale localStorage alone */
export async function fetchCurrentUser() {
  try {
    const data = await apiRequest("/auth/me");
    if (data.user) {
      saveUser(data.user);
      return data.user;
    }
  } catch {
    clearStoredUser();
  }
  return null;
}

export async function logoutUser() {
  try {
    await apiRequest("/auth/logout", { method: "POST" });
  } catch {
    /* ignore */
  }
  clearStoredUser();
  window.location.href = "/login?logout=1";
}
