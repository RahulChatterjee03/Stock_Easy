document.addEventListener("DOMContentLoaded", () => {

  // ✅ Reusable Admin validation
  function validateLogin(username, password, storedData, redirectPage, errorElement) {
    if (storedData &&
        storedData.username === username &&
        storedData.password === password) {
      // Save session for Admin
      localStorage.setItem("session", JSON.stringify({ role: "admin", username }));
      window.location.href = redirectPage;
    } else {
      errorElement.textContent = "❌ Invalid username or password!";
    }
  }

  // ========== ADMIN LOGIN ==========
  const adminLoginForm = document.getElementById("adminLoginForm");
  if (adminLoginForm) {
    adminLoginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("adminUsername").value.trim();
      const password = document.getElementById("adminPassword").value.trim();
      const loginError = document.getElementById("loginError");

      const storedAdmin = JSON.parse(localStorage.getItem("adminCredentials"));
      validateLogin(username, password, storedAdmin, "admin-dashboard.html", loginError);
    });
  }

  // ========== USER LOGIN ==========
  const userLoginForm = document.getElementById("loginForm");
  if (userLoginForm) {
    userLoginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();
      const errorMessage = document.getElementById("error-message");

      // ✅ Get all users stored as an array
      const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

      // ✅ Find the user by email & password
      const foundUser = storedUsers.find(
        (u) => u.email === email && u.password === password
      );

      if (foundUser) {
        // Save session for User
        localStorage.setItem("session", JSON.stringify({ role: "user", email }));
        window.location.href = "user-dashboard.html";
      } else {
        errorMessage.textContent = "❌ Invalid email or password!";
      }
    });
  }
});
