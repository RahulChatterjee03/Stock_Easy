// verification-details.js

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const userId = params.get("id"); // Get user ID from query string

  const userInfoEl = document.getElementById("userInfo");
  const docsGrid = document.getElementById("docsGrid");

  if (!userId) {
    userInfoEl.innerHTML = "<p class='error'>❌ No user selected for verification.</p>";
    return;
  }

  // Fetch manually entered requests from localStorage
  let requests = JSON.parse(localStorage.getItem("verificationRequests")) || [];
  const request = requests.find(r => String(r.id) === String(userId));

  if (!request) {
    userInfoEl.innerHTML = "<p class='error'>❌ No verification data found for this user.</p>";
    return;
  }

  // Render user details
  userInfoEl.innerHTML = `
    <p><strong>User ID:</strong> ${request.id}</p>
    <p><strong>Name:</strong> ${request.firstName || ""} ${request.lastName || ""}</p>
    <p><strong>Shop:</strong> ${request.shop || "-"}</p>
    <p><strong>City:</strong> ${request.city || "-"}</p>
    <p><strong>Country:</strong> ${request.country || "-"}</p>
    <p><strong>Request Date:</strong> ${request.requestDate || "-"}</p>
    <p><strong>Status:</strong> ${request.status || "Pending"}</p>
  `;

  // Render uploaded documents
  if (request.documents && request.documents.length > 0) {
    docsGrid.innerHTML = request.documents
      .map(doc => `
        <div class="doc-card">
          <p><strong>${doc.type}</strong></p>
          ${
            doc.url
              ? `<a href="${doc.url}" target="_blank">📄 View Document</a>`
              : `<p class="error">❌ No file uploaded</p>`
          }
        </div>
      `)
      .join("");
  } else {
    docsGrid.innerHTML = "<p class='error'>❌ No documents uploaded</p>";
  }
});

// Approve user
function approveUser() {
  const params = new URLSearchParams(window.location.search);
  const userId = params.get("id");

  let requests = JSON.parse(localStorage.getItem("verificationRequests")) || [];
  requests = requests.map(req =>
    String(req.id) === String(userId) ? { ...req, status: "Approved" } : req
  );
  localStorage.setItem("verificationRequests", JSON.stringify(requests));

  // Move to active users
  let activeUsers = JSON.parse(localStorage.getItem("activeUsers")) || [];
  const approvedUser = requests.find(r => String(r.id) === String(userId));
  if (approvedUser) {
    approvedUser.lastActive = new Date().toISOString().split("T")[0];
    activeUsers.push(approvedUser);
    localStorage.setItem("activeUsers", JSON.stringify(activeUsers));
  }

  alert(`✅ User ${userId} approved successfully!`);
  window.location.href = "admin-dashboard.html";
}

// Reject user
function rejectUser() {
  const params = new URLSearchParams(window.location.search);
  const userId = params.get("id");

  const reason = prompt("Enter reason for rejection:");
  if (!reason) return;

  let requests = JSON.parse(localStorage.getItem("verificationRequests")) || [];
  requests = requests.map(req =>
    String(req.id) === String(userId)
      ? { ...req, status: "Rejected", rejectionReason: reason }
      : req
  );
  localStorage.setItem("verificationRequests", JSON.stringify(requests));

  alert(`❌ User ${userId} rejected. Reason: ${reason}`);
  window.location.href = "admin-dashboard.html";
}


/* ===============================
   Verification Form Handling
=============================== */
const verifyForm = document.getElementById("verifyForm");
if (verifyForm) {
  verifyForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const request = {
      id: Date.now(),
      firstName: document.getElementById("firstName")?.value.trim(),
      middleName: document.getElementById("middleName")?.value.trim(),
      lastName: document.getElementById("lastName")?.value.trim(),
      businessName: document.getElementById("businessName")?.value.trim(),
      phone: document.getElementById("phone")?.value.trim(),
      aadhaar: document.getElementById("aadhaar")?.value.trim(),
      gst: document.getElementById("gst")?.value.trim(),
      pan: document.getElementById("pan")?.value.trim(),
      drugLicense: document.getElementById("drugLicense")?.value.trim(),
      city: document.getElementById("city")?.value.trim(),
      country: document.getElementById("country")?.value.trim(),
      requestDate: new Date().toISOString().split("T")[0],
      status: "Pending",
      documents: collectUploadedDocs()
    };

    if (!request.firstName || !request.lastName || !request.businessName) {
      alert("⚠️ Please fill in required fields.");
      return;
    }

    saveVerificationRequest(request);
    alert("✅ Verification request submitted!");
    verifyForm.reset();
    document.getElementById("verificationStatus").innerHTML = "<span>⏳ Pending Review</span>";
  });
}

/* Helpers */
function saveVerificationRequest(request) {
  let requests = JSON.parse(localStorage.getItem("verificationRequests")) || [];
  requests.push(request);
  localStorage.setItem("verificationRequests", JSON.stringify(requests));
}

function collectUploadedDocs() {
  const files = document.querySelectorAll(".doc-input");
  let docs = [];
  files.forEach(input => {
    if (input.files.length > 0) {
      docs.push({
        type: input.getAttribute("data-doc-type"),
        url: URL.createObjectURL(input.files[0])
      });
    }
  });
  return docs;
}
