document.getElementById("registerForm")?.addEventListener("submit", function(e) {
  e.preventDefault();

  // Collect values
  const firstName = document.getElementById("firstName").value.trim();
  const middleName = document.getElementById("middleName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const contact = document.getElementById("contact").value.trim();
  const email = document.getElementById("email").value.trim();
  const address = document.getElementById("address").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const errorMsg = document.getElementById("error-message");

  // Validation
  if (!firstName || !lastName || !contact || !email || !address || !password) {
    errorMsg.textContent = "Please fill in all required fields.";
    return;
  }
  if (!/^\d{10}$/.test(contact)) {
    errorMsg.textContent = "Contact number must be 10 digits.";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errorMsg.textContent = "Invalid email format.";
    return;
  }
  if (password.length < 6) {
    errorMsg.textContent = "Password must be at least 6 characters.";
    return;
  }
  if (password !== confirmPassword) {
    errorMsg.textContent = "Passwords do not match.";
    return;
  }

  // Create user object
  const newUser = {
    firstName,
    middleName,
    lastName,
    contact,
    email,
    address,
    password
  };

  // Save to localStorage
  let users = JSON.parse(localStorage.getItem("users")) || [];
  const exists = users.find(u => u.email === email);
  if (exists) {
    errorMsg.textContent = "Email already registered!";
    return;
  }
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  // Save to backend (dummy API call example)
  fetch("http://localhost:5000/api/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newUser)
  })
  .then(res => res.json())
  .then(data => {
    console.log("Saved to backend:", data);
    alert("Registration successful!");
    window.location.href = "login.html";
  })
  .catch(err => {
    console.error("Backend error:", err);
    alert("Registered locally. Backend not connected.");
    window.location.href = "login.html";
  });
});
