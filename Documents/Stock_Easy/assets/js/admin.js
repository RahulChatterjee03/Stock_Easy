// // Toggle sections
// function openSection(id) {
//   document.querySelectorAll(".section").forEach(sec => sec.classList.remove("active"));
//   const section = document.getElementById(id);
//   if (section) section.classList.add("active");

//   if (id === "verification") loadVerificationRequests();
//   if (id === "users") loadUsers();
//   if (id === "feedback") loadFeedback();
// }

// // Load dashboard summary counts
// function loadDashboardCounts() {
//   const users = JSON.parse(localStorage.getItem("users")) || [];

//   const pending = users.filter(u => u.status === "pending").length;
//   const active = users.filter(u => u.status === "approved").length;
//   const feedback = JSON.parse(localStorage.getItem("feedback"))?.length || 0;

//   document.getElementById("verificationCount").textContent = `${pending} Pending`;
//   document.getElementById("activeUsers").textContent = `${active} Active`;
//   document.getElementById("feedbackCount").textContent = `${feedback} Messages`;
// }

// // Load verification requests
// function loadVerificationRequests() {
//   const users = JSON.parse(localStorage.getItem("users")) || [];
//   const pendingUsers = users.filter(u => u.status === "pending");
//   const tableBody = document.getElementById("verificationTableBody");
//   tableBody.innerHTML = "";

//   pendingUsers.forEach(user => {
//     const row = `
//       <tr>
//         <td>${user.userId}</td>
//         <td>${user.firstName} ${user.lastName}</td>
//         <td>${user.businessName}</td>
//         <td>${user.requestDate || "N/A"}</td>
//         <td><span class="badge pending">Pending</span></td>
//         <td><button onclick="viewDetails('${user.userId}')">Show Details</button></td>
//       </tr>
//     `;
//     tableBody.innerHTML += row;
//   });
// }

// // Load active users
// function loadUsers() {
//   const users = JSON.parse(localStorage.getItem("users")) || [];
//   const activeUsers = users.filter(u => u.status === "approved");
//   const tableBody = document.getElementById("usersTableBody");
//   tableBody.innerHTML = "";

//   activeUsers.forEach(user => {
//     const row = `
//       <tr>
//         <td>${user.userId}</td>
//         <td>${user.firstName} ${user.lastName}</td>
//         <td>${user.businessName}</td>
//         <td><span class="badge approved">Approved</span></td>
//         <td>${user.lastActive || "N/A"}</td>
//       </tr>
//     `;
//     tableBody.innerHTML += row;
//   });
// }

// // Load feedback
// function loadFeedback() {
//   const feedbackList = JSON.parse(localStorage.getItem("feedback")) || [];
//   const tableBody = document.getElementById("feedbackTableBody");
//   tableBody.innerHTML = "";

//   feedbackList.forEach(msg => {
//     const row = `
//       <tr>
//         <td>${msg.user}</td>
//         <td>${msg.message}</td>
//         <td>${msg.date}</td>
//       </tr>
//     `;
//     tableBody.innerHTML += row;
//   });
// }

// // View details (redirect to another page)
// function viewDetails(userId) {
//   localStorage.setItem("selectedUser", userId);
//   window.location.href = "verification-details.html";
// }


// function openSection(sectionId) {
//   document.querySelectorAll(".section").forEach(sec => sec.classList.add("hidden"));
//   document.getElementById(sectionId).classList.remove("hidden");
// }

// // Dummy data loader
// function loadUsers() {
//   const usersTable = document.getElementById("usersTableBody");
//   usersTable.innerHTML = `
//     <tr><td>U001</td><td>Rahul</td><td>HealthPlus</td><td>Active</td><td>2025-09-20</td></tr>
//     <tr><td>U002</td><td>Anita</td><td>MediCare</td><td>Inactive</td><td>2025-09-19</td></tr>
//   `;

//   const verificationTable = document.getElementById("verificationTableBody");
//   verificationTable.innerHTML = `
//     <tr>
//       <td>U003</td>
//       <td>Kiran</td>
//       <td>Life Pharmacy</td>
//       <td>2025-09-21</td>
//       <td>Pending</td>
//       <td><button onclick="viewDetails('U003')">Show Details</button></td>
//     </tr>
//   `;

//   const feedbackTable = document.getElementById("feedbackTableBody");
//   feedbackTable.innerHTML = `
//     <tr><td>Rahul</td><td>Need help with stock</td><td>2025-09-19</td></tr>
//   `;

//   document.getElementById("verificationCount").textContent = "1 Pending";
//   document.getElementById("activeUsers").textContent = "2 Active";
//   document.getElementById("feedbackCount").textContent = "1 Messages";
// }

// function viewDetails(userId) {
//   alert("Opening details page for " + userId);
//   window.location.href = "verification-details.html?user=" + userId;
// }

// // Settings modal
// function openSettings() {
//   document.getElementById("settingsModal").classList.remove("hidden");
// }
// function closeSettings() {
//   document.getElementById("settingsModal").classList.add("hidden");
// }

// // Logout
// function logout() {
//   localStorage.clear();
//   alert("Logged out successfully!");
//   window.location.href = "login.html";
// }


// function loadVerificationRequests() {
//   const requests = JSON.parse(localStorage.getItem("verificationRequests")) || [];
//   const tbody = document.getElementById("verificationTableBody");
//   if (!tbody) return;
//   tbody.innerHTML = "";

//   requests.forEach(req => {
//     const row = document.createElement("tr");
//     row.innerHTML = `
//       <td>${req.id}</td>
//       <td>${req.firstName} ${req.lastName}</td>
//       <td>${req.shop}</td>
//       <td>${req.requestDate}</td>
//       <td>${req.status}</td>
//       <td><button onclick="viewDetails('${req.id}')">Show Details</button></td>
//     `;
//     tbody.appendChild(row);
//   });

//   // Update dashboard count
//   document.getElementById("verificationCount").textContent =
//     requests.filter(r => r.status === "Pending").length + " Pending";
// }

// function viewDetails(userId) {
//   window.location.href = `verification-details.html?user=${userId}`;
// }

// // admin.js

// document.addEventListener("DOMContentLoaded", () => {
//   loadVerificationRequests();
//   loadActiveUsers();
//   loadFeedback();
// });

// // Load Verification Requests into the table
// function loadVerificationRequests() {
//   const requests = JSON.parse(localStorage.getItem("verificationRequests")) || [];
//   const tbody = document.getElementById("verificationTableBody");
//   const count = document.getElementById("verificationCount");

//   tbody.innerHTML = "";

//   if (requests.length === 0) {
//     tbody.innerHTML = `<tr><td colspan="6">No verification requests found</td></tr>`;
//     count.textContent = "0 Pending";
//     return;
//   }

//   let pendingCount = 0;

//   requests.forEach((req) => {
//     if (req.status === "Pending") pendingCount++;

//     const row = document.createElement("tr");
//     row.innerHTML = `
//       <td>${req.id}</td>
//       <td>${req.name}</td>
//       <td>${req.shop}</td>
//       <td>${req.date}</td>
//       <td>${req.status}</td>
//       <td>
//         <a href="verification-details.html?id=${req.id}" class="details-btn">Show Details</a>
//       </td>
//     `;
//     tbody.appendChild(row);
//   });

//   count.textContent = `${pendingCount} Pending`;
// }

// // Load Active Users
// function loadActiveUsers() {
//   const users = JSON.parse(localStorage.getItem("activeUsers")) || [];
//   const tbody = document.getElementById("usersTableBody");
//   const count = document.getElementById("activeUsers");

//   tbody.innerHTML = "";

//   if (users.length === 0) {
//     tbody.innerHTML = `<tr><td colspan="5">No active users</td></tr>`;
//     count.textContent = "0 Active";
//     return;
//   }

//   users.forEach((user) => {
//     const row = document.createElement("tr");
//     row.innerHTML = `
//       <td>${user.id}</td>
//       <td>${user.name}</td>
//       <td>${user.shop}</td>
//       <td>${user.status}</td>
//       <td>${user.lastActive}</td>
//     `;
//     tbody.appendChild(row);
//   });

//   count.textContent = `${users.length} Active`;
// }

// // Load Feedback
// function loadFeedback() {
//   const feedbacks = JSON.parse(localStorage.getItem("feedback")) || [];
//   const tbody = document.getElementById("feedbackTableBody");
//   const count = document.getElementById("feedbackCount");

//   tbody.innerHTML = "";

//   if (feedbacks.length === 0) {
//     tbody.innerHTML = `<tr><td colspan="3">No feedback messages</td></tr>`;
//     count.textContent = "0 Messages";
//     return;
//   }

//   feedbacks.forEach((fb) => {
//     const row = document.createElement("tr");
//     row.innerHTML = `
//       <td>${fb.user}</td>
//       <td>${fb.message}</td>
//       <td>${fb.date}</td>
//     `;
//     tbody.appendChild(row);
//   });

//   count.textContent = `${feedbacks.length} Messages`;
// }




// ================= Section Toggle =================
// Toggle sections
function openSection(id) {
  document.querySelectorAll(".section").forEach(sec => sec.classList.add("hidden"));
  const section = document.getElementById(id);
  if (section) section.classList.remove("hidden");

  if (id === "verification") loadVerificationRequests();
  if (id === "users") loadActiveUsers();
  if (id === "feedback") loadFeedback();
}

// Load verification requests dynamically
function loadVerificationRequests() {
  const requests = JSON.parse(localStorage.getItem("verificationRequests")) || [];
  const tbody = document.getElementById("verificationTableBody");
  const count = document.getElementById("verificationCount");

  tbody.innerHTML = "";

  if (requests.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6">No verification requests found</td></tr>`;
    count.textContent = "0 Pending";
    return;
  }

  let pendingCount = 0;

  requests.forEach(req => {
    if (req.status === "Pending") pendingCount++;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${req.id}</td>
      <td>${req.firstName} ${req.lastName}</td>
      <td>${req.shop}</td>
      <td>${req.requestDate}</td>
      <td><span class="badge ${req.status.toLowerCase()}">${req.status}</span></td>
      <td><a href="verification-details.html?id=${req.id}" class="details-btn">Show Details</a></td>
    `;
    tbody.appendChild(row);
  });

  count.textContent = `${pendingCount} Pending`;
}

// Load active users
function loadActiveUsers() {
  const users = JSON.parse(localStorage.getItem("activeUsers")) || [];
  const tbody = document.getElementById("usersTableBody");
  const count = document.getElementById("activeUsers");

  tbody.innerHTML = "";

  if (users.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5">No active users</td></tr>`;
    count.textContent = "0 Active";
    return;
  }

  users.forEach(user => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${user.id}</td>
      <td>${user.firstName} ${user.lastName}</td>
      <td>${user.shop}</td>
      <td><span class="badge approved">Approved</span></td>
      <td>${user.lastActive}</td>
    `;
    tbody.appendChild(row);
  });

  count.textContent = `${users.length} Active`;
}

// Load feedback
function loadFeedback() {
  const feedbacks = JSON.parse(localStorage.getItem("feedback")) || [];
  const tbody = document.getElementById("feedbackTableBody");
  const count = document.getElementById("feedbackCount");

  tbody.innerHTML = "";

  if (feedbacks.length === 0) {
    tbody.innerHTML = `<tr><td colspan="3">No feedback messages</td></tr>`;
    count.textContent = "0 Messages";
    return;
  }

  feedbacks.forEach(fb => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${fb.user}</td>
      <td>${fb.message}</td>
      <td>${fb.date}</td>
    `;
    tbody.appendChild(row);
  });

  count.textContent = `${feedbacks.length} Messages`;
}

// Settings modal
function openSettings() {
  document.getElementById("settingsModal").classList.remove("hidden");
}
function closeSettings() {
  document.getElementById("settingsModal").classList.add("hidden");
}

// Logout
function logout() {
  localStorage.removeItem("session");
  window.location.href = "login.html";
}

// On page load
document.addEventListener("DOMContentLoaded", () => {
  loadVerificationRequests();
  loadActiveUsers();
  loadFeedback();
});

document.addEventListener("DOMContentLoaded", () => {
  renderPendingRequests();
  renderActiveUsers();
});

// 🔹 Render Pending Verification Requests
function renderPendingRequests() {
  const requests = JSON.parse(localStorage.getItem("verificationRequests")) || [];
  const pendingRequests = requests.filter(r => r.status === "Pending");

  const tableBody = document.getElementById("pendingRequestsTableBody");
  if (!tableBody) return;

  tableBody.innerHTML = pendingRequests.length
    ? pendingRequests
        .map(
          (req, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td>${req.firstName || ""} ${req.lastName || ""}</td>
        <td>${req.shop}</td>
        <td>${req.city || "-"}</td>
        <td>${req.country || "-"}</td>
        <td>${req.requestDate}</td>
        <td>${req.status}</td>
        <td>
          <a href="verification-details.html?id=${req.id}">🔍 View</a>
        </td>
      </tr>
    `
        )
        .join("")
    : `<tr><td colspan="8">✅ No pending requests</td></tr>`;
}

// 🔹 Render Active Users
function renderActiveUsers() {
  const activeUsers = JSON.parse(localStorage.getItem("activeUsers")) || [];

  const tableBody = document.getElementById("activeUsersTableBody");
  if (!tableBody) return;

  tableBody.innerHTML = activeUsers.length
    ? activeUsers
        .map(
          (user, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td>${user.firstName || ""} ${user.lastName || ""}</td>
        <td>${user.shop}</td>
        <td>${user.city || "-"}</td>
        <td>${user.country || "-"}</td>
        <td>${user.requestDate}</td>
        <td>${user.lastActive || "-"}</td>
        <td>${user.status}</td>
      </tr>
    `
        )
        .join("")
    : `<tr><td colspan="8">🙌 No active users yet</td></tr>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const adminName = localStorage.getItem("adminName") || "Rahul Chatterjee"; 
  const avatarImg = document.getElementById("avatarImg");
  const avatarFallback = document.getElementById("avatarFallback");

  // If profile picture exists
  const profilePic = localStorage.getItem("adminAvatar"); 
  if (profilePic) {
    avatarImg.src = profilePic;
    avatarImg.classList.remove("hidden");
    avatarFallback.style.display = "none";
  } else {
    // Generate initials from name
    const initials = adminName.split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase()
      .slice(0,2);

    avatarFallback.textContent = initials;
  }
});


// Open/Close modal
function openSettings() {
  document.getElementById("settingsModal").style.display = "block";
}
function closeSettings() {
  document.getElementById("settingsModal").style.display = "none";
}

// Upload Avatar
function uploadAvatar() {
  const fileInput = document.getElementById("avatarUpload");
  const file = fileInput.files[0];
  if (!file) {
    alert("Please select an image first.");
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const base64Img = e.target.result;
    localStorage.setItem("adminAvatar", base64Img);

    // Update immediately
    document.getElementById("avatarImg").src = base64Img;
    document.getElementById("avatarImg").classList.remove("hidden");
    document.getElementById("avatarFallback").style.display = "none";

    alert("✅ Avatar updated successfully!");
  };
  reader.readAsDataURL(file);
}

// Save Admin Name
function saveAdminName() {
  const nameInput = document.getElementById("adminNameInput").value.trim();
  if (!nameInput) {
    alert("Please enter a valid name.");
    return;
  }

  localStorage.setItem("adminName", nameInput);

  // Update initials if no avatar exists
  if (!localStorage.getItem("adminAvatar")) {
    const initials = nameInput.split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase()
      .slice(0,2);
    document.getElementById("avatarFallback").textContent = initials;
  }

  alert("✅ Admin name updated!");
}

 document.addEventListener("DOMContentLoaded", () => {
      loadDashboard();
      loadAvatar();
    });

    // Load avatar or fallback initials
    function loadAvatar() {
      const avatarImg = document.getElementById("avatarImg");
      const avatarFallback = document.getElementById("avatarFallback");
      const savedAvatar = localStorage.getItem("adminAvatar");
      const adminName = localStorage.getItem("adminName") || "Admin";

      if (savedAvatar) {
        avatarImg.src = savedAvatar;
        avatarImg.classList.remove("hidden");
        avatarFallback.classList.add("hidden");
      } else {
        avatarFallback.textContent = adminName.split(" ").map(n => n[0]).join("").toUpperCase().slice(0,2);
        avatarImg.classList.add("hidden");
        avatarFallback.classList.remove("hidden");
      }
    }

    // Upload avatar
    function uploadAvatar() {
      const fileInput = document.getElementById("avatarUpload");
      if (fileInput.files.length === 0) return alert("Select a file to upload.");

      const reader = new FileReader();
      reader.onload = function(e) {
        localStorage.setItem("adminAvatar", e.target.result);
        loadAvatar();
        alert("✅ Avatar updated!");
      };
      reader.readAsDataURL(fileInput.files[0]);
    }

    // Save admin name
    function saveAdminName() {
      const name = document.getElementById("adminNameInput").value.trim();
      if (!name) return alert("Enter a name.");
      localStorage.setItem("adminName", name);
      loadAvatar();
      alert("✅ Admin name saved!");
    }

    // View avatar modal
    function viewAvatar() {
      const preview = document.getElementById("avatarPreview");
      const savedAvatar = localStorage.getItem("adminAvatar");
      const adminName = localStorage.getItem("adminName") || "Admin";

      if (savedAvatar) {
        preview.src = savedAvatar;
      } else {
        // Generate initials fallback
        const initials = adminName.split(" ").map(n => n[0]).join("").toUpperCase().slice(0,2);
        const canvas = document.createElement("canvas");
        canvas.width = 200;
        canvas.height = 200;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ff8c00";
        ctx.fillRect(0,0,200,200);
        ctx.fillStyle = "#fff";
        ctx.font = "bold 80px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(initials, 100, 100);
        preview.src = canvas.toDataURL();
      }

      document.getElementById("avatarModal").classList.remove("hidden");
    }

    function closeAvatarModal() {
      document.getElementById("avatarModal").classList.add("hidden");
    }
