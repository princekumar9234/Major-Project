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

export const FRONTEND_URL =
  process.env.REACT_APP_FRONTEND_URL || "http://localhost:3000";

export function goToLogin() {
  clearStoredUser();
  window.location.href = `${FRONTEND_URL}/login?logout=1`;
}

/** Read user passed from frontend login redirect (?user=...) */
export function consumeUserFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const encoded = params.get("user");
  if (!encoded) return null;

  try {
    const user = JSON.parse(atob(decodeURIComponent(encoded)));
    clearStoredUser();
    saveUser(user);
    window.history.replaceState({}, document.title, window.location.pathname);
    return user;
  } catch {
    return null;
  }
}
