// Simple login protection for Library Management System
// Demo credentials: username = admin, password = 12345
const LIB_AUTH_KEY = "libraryLoggedInUser";

function isLoggedIn() {
  return localStorage.getItem(LIB_AUTH_KEY) !== null;
}

function logout() {
  localStorage.removeItem(LIB_AUTH_KEY);
  window.location.href = "login.html";
}

function protectPage() {
  const page = window.location.pathname.split("/").pop() || "index.html";

  // Login page should not be protected
  if (page === "login.html") {
    if (isLoggedIn()) {
      window.location.href = "index.html";
    }
    return;
  }

  // Other pages require login
  if (!isLoggedIn()) {
    window.location.href = "login.html";
  }
}

protectPage();
