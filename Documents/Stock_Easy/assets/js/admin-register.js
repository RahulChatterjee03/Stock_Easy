document.getElementById("adminRegisterForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("adminUsername").value.trim();
  const email = document.getElementById("adminEmail").value.trim();
  const password = document.getElementById("adminPassword").value.trim();
  const confirmPassword = document.getElementById("adminConfirmPassword").value.trim();

  if (!username || !email || !password || !confirmPassword) {
    alert("All fields are required!");
    return;
  }
  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  // Save admin data
  const adminData = { username, email, password };
  localStorage.setItem("adminCredentials", JSON.stringify(adminData));

  alert("✅ Admin registered successfully! Please login.");
  window.location.href = "admin-login.html";
});
