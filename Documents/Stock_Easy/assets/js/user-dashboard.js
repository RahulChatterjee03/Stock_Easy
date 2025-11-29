// /* ======================================================
//    🏠 HOME PAGE STATS — Weekly, Monthly Sales & Plan Info
// ====================================================== */
// const sales = JSON.parse(localStorage.getItem("sales")) || [];
// const now = new Date();

// let weeklySales = 0;
// let monthlySales = 0;

// // Calculate sales from last 7 and 30 days
// sales.forEach(sale => {
//   const saleDate = new Date(sale.date);
//   const diffDays = (now - saleDate) / (1000 * 60 * 60 * 24);
//   if (diffDays <= 7) weeklySales += parseFloat(sale.total);
//   if (diffDays <= 30) monthlySales += parseFloat(sale.total);
// });

// // Display weekly & monthly sales
// document.getElementById("weeklySales").textContent = `₹${weeklySales.toFixed(2)}`;
// document.getElementById("monthlySales").textContent = `₹${monthlySales.toFixed(2)}`;

// // Example: Days left before plan expiry
// const planExpiry = new Date();
// planExpiry.setDate(planExpiry.getDate() + 15); // Example: 15 days left
// const diffTime = planExpiry - now;
// const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
// document.getElementById("daysLeft").textContent = daysLeft;


// /* ======================================================
//    📁 SECTION SWITCHING — Sidebar Navigation
// ====================================================== */
// function showSection(sectionId) {
//   // Hide all sections
//   document.querySelectorAll(".section").forEach(sec => sec.classList.add("hidden"));

//   // Show selected section
//   document.getElementById(sectionId).classList.remove("hidden");

//   // Re-trigger animation for Stock section
//   if (sectionId === "stock") {
//     const table = document.querySelector("#stock table");
//     if (table) {
//       table.style.animation = "none";
//       void table.offsetWidth; // Force reflow
//       table.style.animation = "slideInTable 0.7s ease forwards";
//     }
//   }

//   // Highlight active sidebar item
//   document.querySelectorAll(".sidebar ul li").forEach(li => li.classList.remove("active"));
//   const clickedItem = [...document.querySelectorAll(".sidebar ul li")]
//     .find(li => li.getAttribute("onclick")?.includes(sectionId));
//   if (clickedItem) clickedItem.classList.add("active");
// }

// // Default: show Home section on page load
// showSection('home');


// /* ======================================================
//    💾 LOCALSTORAGE HELPERS
// ====================================================== */
// function getData(key) {
//   return JSON.parse(localStorage.getItem(key)) || [];
// }

// function saveData(key, data) {
//   localStorage.setItem(key, JSON.stringify(data));
// }


// /* ======================================================
//    💊 ADD MEDICINE — Handles new medicine form submission
// ====================================================== */
// document.getElementById("addMedicineForm")?.addEventListener("submit", function (e) {
//   e.preventDefault();

//   // Collect form data
//   const medicine = {
//     medId: document.getElementById("medId").value.trim(),
//     batchNo: document.getElementById("batchNo").value.trim(),
//     medName: document.getElementById("medName").value.trim(),
//     manfName: document.getElementById("manfName").value.trim(),
//     expiry: document.getElementById("expiry").value,
//     manfDate: document.getElementById("manfDate").value,
//     buyingCost: parseFloat(document.getElementById("buyingCost").value),
//     sellingCost: parseFloat(document.getElementById("sellingCost").value),
//     quantity: parseInt(document.getElementById("quantity").value),
//     shopOwnerId: document.getElementById("shopOwnerId").value.trim()
//   };

//   // Save to localStorage
//   let medicines = getData("medicines");
//   medicines.push(medicine);
//   saveData("medicines", medicines);

//   alert("✅ Medicine added successfully!");
//   document.getElementById("addMedicineForm").reset();
//   renderMedicineStock(); // Refresh table
// });


// /* ======================================================
//    🔔 PUSH NOTIFICATIONS — For expiry alerts or updates
// ====================================================== */
// function pushNotification(message) {
//   let notifications = getData("notifications");
//   if (!notifications.includes(message)) {
//     notifications.push(message);
//     saveData("notifications", notifications);
//     renderNotifications();
//   }
// }


// /* ======================================================
//    🔔 RENDER NOTIFICATIONS — Show notification list
// ====================================================== */
// function renderNotifications() {
//   const container = document.getElementById("notifList");
//   const badge = document.getElementById("notifBadge");
//   const notifications = getData("notifications");

//   if (!container || !badge) return;

//   container.innerHTML = "";
//   notifications.forEach(msg => {
//     const li = document.createElement("li");
//     li.innerHTML = `<a href="#" class="notification-link">${msg}</a>`;

//     // When clicked, open Stock section and scroll to the medicine
//     li.querySelector("a").addEventListener("click", (e) => {
//       e.preventDefault();
//       showSection("stock");

//       const medicineTable = document.getElementById("medicineTableBody");
//       const parts = msg.split(" ");
//       const medName = parts[0];
//       const batchNo = parts.find(p => p.startsWith("Batch"))?.split(":")[1] || "";
//       const row = Array.from(medicineTable.rows)
//         .find(r => r.cells[2].innerText === medName && r.cells[1].innerText === batchNo);
//       if (row) row.scrollIntoView({ behavior: "smooth", block: "center" });
//     });

//     container.appendChild(li);
//   });

//   // Show notification count badge
//   badge.style.display = notifications.length > 0 ? "inline" : "none";
//   badge.textContent = notifications.length;
// }










// /* ======================================================
//    🧾 BILLING & SALES MANAGEMENT + SALES REPORT
// ====================================================== */
// /* ======================================================
//    🧾 BILLING & STOCK MANAGEMENT WITH REAL-TIME STOCK
// ====================================================== */
// document.addEventListener("DOMContentLoaded", () => {









// /* ===============================================
//      💊 STOCK TABLE RENDER
//   =============================================== */
//   function renderMedicineStock() {
//     const tbody = document.getElementById("medicineTableBody");
//     if (!tbody) return;

//     const medicines = JSON.parse(localStorage.getItem("medicines")) || [];
//     tbody.innerHTML = "";

//     if (medicines.length === 0) {
//       tbody.innerHTML = `<tr><td colspan="11" style="text-align:center; color:#777; font-style:italic;">No medicines added yet.</td></tr>`;
//       return;
//     }

//     const today = new Date();

//     medicines.forEach(m => {
//       if (!m || !m.medId || !m.medName) return;

//       const expiryDate = new Date(m.expiry);
//       let rowClass = "";

//       if (expiryDate < today) rowClass = "expired";
//       else {
//         const diffDays = Math.ceil((expiryDate - today) / (1000*60*60*24));
//         rowClass = diffDays <= 30 ? "near-expiry" : "safe";
//       }

//       const stockText = parseInt(m.quantity) <= 0 ? "Out of Stock" : m.quantity;

//       const row = document.createElement("tr");
//       row.classList.add(rowClass);
//       row.innerHTML = `
//         <td>${m.medId}</td>
//         <td>${m.batchNo}</td>
//         <td>${m.medName}</td>
//         <td>${m.manfName}</td>
//         <td>${m.manfDate}</td>
//         <td>${m.expiry}</td>
//         <td>${m.buyingCost}</td>
//         <td>${m.sellingCost}</td>
//         <td>${stockText}</td>
//         <td>${m.shopOwnerId}</td>
//         <td><button class="btn-action delete-btn" onclick="deleteMedicine('${m.medId}')">🗑️</button></td>
//       `;
//       tbody.appendChild(row);
//     });
//   }

//     // --------------------------
//   // 🗑️ DELETE MEDICINE FUNCTION
//   // --------------------------
//   window.deleteMedicine = function (medId) {
//     if (!confirm("Are you sure you want to delete this medicine?")) return;

//     const medicines = JSON.parse(localStorage.getItem("medicines")) || [];
//     const updated = medicines.filter(m => m.medId !== medId);

//     localStorage.setItem("medicines", JSON.stringify(updated));

//     alert("🗑️ Medicine deleted successfully!");
//     renderMedicineStock();
//     loadMedicines();
//   };


//   /* ===============================================
//      💰 LOAD BILLING DROPDOWN (Only in-stock)
//   =============================================== */
//   function loadMedicines() {
//     const medSelect = document.getElementById("billMedId");
//     if (!medSelect) return;

//     medSelect.innerHTML = '<option value="">Select Medicine</option>';
//     const medicines = JSON.parse(localStorage.getItem("medicines")) || [];
//     const today = new Date();

//     medicines.forEach(m => {
//       const medName = m.medName?.trim() || "";
//       const batch = m.batchNo?.trim() || "N/A";
//       const expiryDate = m.expiry || "";
//       const sellingCost = parseFloat(m.sellingCost) || 0;
//       const stock = parseInt(m.quantity) || 0;
//       const medId = m.medId || `${medName}_${batch}`;

//       if (!medName || stock <= 0) return; // Skip unnamed or out-of-stock

//       let daysLeft = Infinity;
//       if (expiryDate) daysLeft = Math.ceil((new Date(expiryDate) - today) / (1000*60*60*24));

//       let color = "";
//       if (daysLeft <= 0) color = "red";
//       else if (daysLeft <= 30) color = "orange";

//       const label = `${medName} (Batch: ${batch}) - ₹${sellingCost}${daysLeft<=30?` ⚠️ Exp: ${expiryDate}`:""}`;

//       const option = document.createElement("option");
//       option.value = medId;
//       option.textContent = label;
//       option.style.color = color;

//       option.dataset.name = medName;
//       option.dataset.batch = batch;
//       option.dataset.price = sellingCost;
//       option.dataset.stock = stock;
//       option.dataset.expiry = expiryDate;

//       medSelect.appendChild(option);
//     });
//   }











//   const medSelect = document.getElementById("billMedId");
//   const qtyInput = document.getElementById("billQuantity");
//   const totalInput = document.getElementById("billTotalAmount");
//   const billingForm = document.getElementById("billingForm");

//   // --------------------------
//   // Render stock table
//   // --------------------------
//   function renderMedicineStock() {
//     const tbody = document.getElementById("medicineTableBody");
//     if (!tbody) return;

//     const medicines = JSON.parse(localStorage.getItem("medicines")) || [];
//     tbody.innerHTML = "";

//     const today = new Date();

//     if (medicines.length === 0) {
//       tbody.innerHTML = `<tr><td colspan="11" style="text-align:center; color:#777; font-style:italic;">No medicines added yet.</td></tr>`;
//       return;
//     }

//     medicines.forEach(m => {
//       if (!m || !m.medId || !m.medName) return;

//       const expiryDate = new Date(m.expiry);
//       let rowClass = "";

//       // Determine expiry status
//       if (expiryDate < today) rowClass = "expired";
//       else {
//         const diffDays = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24));
//         rowClass = diffDays <= 30 ? "near-expiry" : "safe";
//       }

//       const row = document.createElement("tr");
//       row.classList.add(rowClass);

//       row.innerHTML = `
//         <td>${m.medId}</td>
//         <td>${m.batchNo}</td>
//         <td>${m.medName}</td>
//         <td>${m.manfName}</td>
//         <td>${m.manfDate}</td>
//         <td>${m.expiry}</td>
//         <td>${m.buyingCost}</td>
//         <td>${m.sellingCost}</td>
//         <td>${m.quantity > 0 ? m.quantity : '<span style="color:red;">Out of Stock</span>'}</td>
//         <td>${m.shopOwnerId}</td>
//         <td><button class="btn-action delete-btn" onclick="deleteMedicine('${m.medId}')">🗑️</button></td>
//       `;
//       tbody.appendChild(row);
//     });
//   }

//   // --------------------------
//   // Load medicines into billing dropdown (only in-stock)
//   // --------------------------
//   function loadMedicines() {
//     if (!medSelect) return;
//     medSelect.innerHTML = '<option value="">Select Medicine</option>';

//     const medicines = JSON.parse(localStorage.getItem("medicines")) || [];
//     const today = new Date();

//     medicines.forEach(med => {
//       const medName = (med.medName || "").trim();
//       const batch = med.batchNo?.trim() || "N/A";
//       const expiryDate = med.expiry || "";
//       const sellingCost = parseFloat(med.sellingCost) || 0;
//       const stock = parseInt(med.quantity) || 0;
//       const medId = med.medId || `${medName}_${batch}`;

//       if (!medName || stock <= 0) return; // Skip unnamed or out-of-stock

//       // Days until expiry
//       let daysLeft = Infinity;
//       if (expiryDate) daysLeft = Math.ceil((new Date(expiryDate) - today) / (1000 * 60 * 60 * 24));

//       // Color code
//       let color = "";
//       if (daysLeft <= 0) color = "red";
//       else if (daysLeft <= 30) color = "orange";

//       const label = `${medName} (Batch: ${batch}) - ₹${sellingCost}${daysLeft <= 30 ? ` ⚠️ Exp: ${expiryDate}` : ""}`;

//       const option = document.createElement("option");
//       option.value = medId;
//       option.textContent = label;
//       option.style.color = color;
//       option.dataset.name = medName;
//       option.dataset.batch = batch;
//       option.dataset.price = sellingCost;
//       option.dataset.stock = stock;
//       option.dataset.expiry = expiryDate;

//       medSelect.appendChild(option);
//     });
//   }

//   loadMedicines();
//   renderMedicineStock();

//   // --------------------------
//   // Auto-calculate total
//   // --------------------------
//   function updateTotal() {
//     const selectedOption = medSelect.selectedOptions[0];
//     if (!selectedOption) return (totalInput.value = "");

//     const price = parseFloat(selectedOption.dataset.price || 0);
//     const qty = parseInt(qtyInput.value || 0);

//     totalInput.value = (price * qty).toFixed(2);
//   }

//   medSelect.addEventListener("change", updateTotal);
//   qtyInput.addEventListener("input", updateTotal);

//   // --------------------------
//   // Handle billing submission
//   // --------------------------
//   billingForm.addEventListener("submit", e => {
//     e.preventDefault();

//     const selectedOption = medSelect.selectedOptions[0];
//     if (!selectedOption) return alert("Please select a medicine!");

//     const quantity = parseInt(qtyInput.value);
//     if (quantity <= 0) return alert("Enter a valid quantity!");

//     const billData = {
//       medId: selectedOption.value,
//       medName: selectedOption.dataset.name,
//       batchNo: selectedOption.dataset.batch,
//       price: parseFloat(selectedOption.dataset.price),
//       quantity: quantity,
//       totalAmount: parseFloat(totalInput.value),
//       shopOwnerId: document.getElementById("billShopOwnerId").value.trim(),
//       customerName: document.getElementById("customerName").value.trim(),
//       date: new Date().toISOString()
//     };

//     // Save bill
//     const bills = JSON.parse(localStorage.getItem("bills")) || [];
//     bills.push(billData);
//     localStorage.setItem("bills", JSON.stringify(bills));

//     alert("✅ Bill created successfully!");

//     // Reduce stock and refresh everything
//     updateMedicineStock(billData.medId, billData.quantity);

//     // Reset form
//     billingForm.reset();
//     totalInput.value = "";
//   });

//   // --------------------------
//   // Reduce stock quantity
//   // --------------------------
//   function updateMedicineStock(medId, qtySold) {
//     const medicines = JSON.parse(localStorage.getItem("medicines")) || [];
//     const medIndex = medicines.findIndex(m => m.medId === medId);
//     if (medIndex !== -1) {
//       medicines[medIndex].quantity = Math.max(0, (parseInt(medicines[medIndex].quantity) || 0) - qtySold);
//       localStorage.setItem("medicines", JSON.stringify(medicines));
//     }

//     // Refresh table & dropdown
//     renderMedicineStock();
//     loadMedicines();
//   }

// });
// /* ======================================================
//    🧾 SALES REPORT LOGIC
// ====================================================== */
// document.addEventListener("DOMContentLoaded", () => {
//   const salesBody = document.getElementById("salesBody");
//   const totalRevenue = document.getElementById("totalRevenue");
//   const salesFilter = document.getElementById("salesFilter");

//   function renderSalesReport(filter = "1week") {
//     const allSales = JSON.parse(localStorage.getItem("bills")) || [];
//     const now = new Date();
//     let filteredSales = [];

//     allSales.forEach(sale => {
//       const saleDate = new Date(sale.date); // ISO string parse
//       let diffDays = (now - saleDate) / (1000 * 60 * 60 * 24);

//       if (
//         (filter === "1week" && diffDays <= 7) ||
//         (filter === "1month" && diffDays <= 30) ||
//         (filter === "6months" && diffDays <= 182) || // approx 6 months
//         (filter === "1year" && diffDays <= 365)
//       ) {
//         filteredSales.push(sale);
//       }
//     });

//     // Clear previous rows
//     salesBody.innerHTML = "";

//     if (filteredSales.length === 0) {
//       salesBody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:#777; font-style:italic;">No sales found</td></tr>`;
//       totalRevenue.textContent = `Total Sales Amount: ₹0`;
//       return;
//     }

//     // Populate table
//     let total = 0;
//     filteredSales.forEach((sale, index) => {
//       total += parseFloat(sale.totalAmount);
//       const row = document.createElement("tr");
//       row.innerHTML = `
//         <td>${index + 1}</td>
//         <td>${sale.medName} (Batch: ${sale.batchNo})</td>
//         <td>${sale.shopOwnerId}</td>
//         <td>${sale.customerName}</td>
//         <td>${sale.quantity}</td>
//         <td>₹${sale.totalAmount.toFixed(2)}</td>
//         <td>${new Date(sale.date).toLocaleString()}</td>
//       `;
//       salesBody.appendChild(row);
//     });

//     totalRevenue.textContent = `Total Sales Amount: ₹${total.toFixed(2)}`;
//   }

//   // Initial render
//   renderSalesReport();

//   // Filter change
//   salesFilter.addEventListener("change", () => {
//     renderSalesReport(salesFilter.value);
//   });

//   // Auto-refresh when a new sale is added
//   window.addEventListener("storage", (event) => {
//     if (event.key === "bills") renderSalesReport(salesFilter.value);
//   });
// });





// /* ======================================================
//    🚪 LOGOUT — Clears session and redirects
// ====================================================== */
// function logout() {
//   localStorage.removeItem("loggedInUser");
//   window.location.href = "index.html";
// }


// /* ======================================================
//    ⚙️ INIT — Render default UI on page load
// ====================================================== */
// document.addEventListener("DOMContentLoaded", () => {
//   renderMedicineStock();
// });


// /* ======================================================
//    🌙 DARK MODE TOGGLE — Save Theme Preference
// ====================================================== */
// const darkToggle = document.getElementById("darkModeToggle");

// darkToggle.addEventListener("change", () => {
//   document.body.classList.toggle("dark-mode", darkToggle.checked);
//   localStorage.setItem("theme", darkToggle.checked ? "dark" : "light");
// });

// // Load saved theme
// window.addEventListener("DOMContentLoaded", () => {
//   const theme = localStorage.getItem("theme");
//   if (theme === "dark") {
//     document.body.classList.add("dark-mode");
//     darkToggle.checked = true;
//   }
// });














/* ======================================================
   🏠 HOME PAGE STATS — Weekly, Monthly Sales & Plan Info
====================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const sales = JSON.parse(localStorage.getItem("sales")) || [];
  const now = new Date();

  let weeklySales = 0;
  let monthlySales = 0;

  sales.forEach(sale => {
    const saleDate = new Date(sale.date);
    const diffDays = (now - saleDate) / (1000 * 60 * 60 * 24);
    if (diffDays <= 7) weeklySales += parseFloat(sale.total);
    if (diffDays <= 30) monthlySales += parseFloat(sale.total);
  });

  const weeklyEl = document.getElementById("weeklySales");
  const monthlyEl = document.getElementById("monthlySales");
  if (weeklyEl && monthlyEl) {
    weeklyEl.textContent = `₹${weeklySales.toFixed(2)}`;
    monthlyEl.textContent = `₹${monthlySales.toFixed(2)}`;
  }

  const planExpiry = new Date();
  planExpiry.setDate(planExpiry.getDate() + 15);
  const diffTime = planExpiry - now;
  const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const daysLeftEl = document.getElementById("daysLeft");
  if (daysLeftEl) daysLeftEl.textContent = daysLeft;
});

/* ======================================================
   📁 SECTION SWITCHING — Sidebar Navigation
====================================================== */
function showSection(sectionId) {
  document.querySelectorAll(".section").forEach(sec => sec.classList.add("hidden"));
  document.getElementById(sectionId)?.classList.remove("hidden");

  if (sectionId === "stock") {
    const table = document.querySelector("#stock table");
    if (table) {
      table.style.animation = "none";
      void table.offsetWidth;
      table.style.animation = "slideInTable 0.7s ease forwards";
    }
  }

  document.querySelectorAll(".sidebar ul li").forEach(li => li.classList.remove("active"));
  const clickedItem = [...document.querySelectorAll(".sidebar ul li")]
    .find(li => li.getAttribute("onclick")?.includes(sectionId));
  if (clickedItem) clickedItem.classList.add("active");
}

showSection("home");

/* ======================================================
   💾 LOCALSTORAGE HELPERS
====================================================== */
function getData(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

/* ======================================================
   💊 ADD MEDICINE FORM HANDLER
====================================================== */
document.getElementById("addMedicineForm")?.addEventListener("submit", e => {
  e.preventDefault();

  const medicine = {
    medId: document.getElementById("medId").value.trim(),
    batchNo: document.getElementById("batchNo").value.trim(),
    medName: document.getElementById("medName").value.trim(),
    manfName: document.getElementById("manfName").value.trim(),
    expiry: document.getElementById("expiry").value,
    manfDate: document.getElementById("manfDate").value,
    buyingCost: parseFloat(document.getElementById("buyingCost").value),
    sellingCost: parseFloat(document.getElementById("sellingCost").value),
    quantity: parseInt(document.getElementById("quantity").value),
    shopOwnerId: document.getElementById("shopOwnerId").value.trim()
  };

  const medicines = getData("medicines");
  medicines.push(medicine);
  saveData("medicines", medicines);

  alert("✅ Medicine added successfully!");
  document.getElementById("addMedicineForm").reset();
  renderMedicineStock();
  renderMedicineDropdown();
});

/* ======================================================
   🔔 NOTIFICATION FUNCTIONS
====================================================== */
function pushNotification(message) {
  const notifications = getData("notifications");
  if (!notifications.includes(message)) {
    notifications.push(message);
    saveData("notifications", notifications);
    renderNotifications();
  }
}

function renderNotifications() {
  const container = document.getElementById("notifList");
  const badge = document.getElementById("notifBadge");
  const notifications = getData("notifications");

  if (!container || !badge) return;

  container.innerHTML = "";
  notifications.forEach(msg => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="#" class="notification-link">${msg}</a>`;
    li.querySelector("a").addEventListener("click", e => {
      e.preventDefault();
      showSection("stock");
      const medicineTable = document.getElementById("medicineTableBody");
      const parts = msg.split(" ");
      const medName = parts[0];
      const batchNo = parts.find(p => p.startsWith("Batch"))?.split(":")[1] || "";
      const row = Array.from(medicineTable.rows)
        .find(r => r.cells[2].innerText === medName && r.cells[1].innerText === batchNo);
      if (row) row.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    container.appendChild(li);
  });

  badge.style.display = notifications.length > 0 ? "inline" : "none";
  badge.textContent = notifications.length;
}

/* ======================================================
   💊 STOCK TABLE + BILLING DROPDOWN + SALES REPORT
====================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const tbody = document.getElementById("medicineTableBody");
  const medSelect = document.getElementById("billMedId");
  const qtyInput = document.getElementById("billQuantity");
  const totalInput = document.getElementById("billTotalAmount");
  const billingForm = document.getElementById("billingForm");

  function renderMedicineStock() {
    if (!tbody) return;
    const medicines = getData("medicines");
    tbody.innerHTML = "";

    if (medicines.length === 0) {
      tbody.innerHTML = `<tr><td colspan="11" style="text-align:center; color:#777; font-style:italic;">No medicines added yet.</td></tr>`;
      return;
    }

    const today = new Date();
    medicines.forEach(m => {
      if (!m.medId || !m.medName) return;
      const expiryDate = new Date(m.expiry);
      const diffDays = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24));
      const row = document.createElement("tr");

      let rowClass = diffDays <= 0 ? "expired" : diffDays <= 30 ? "near-expiry" : "safe";
      const stockText = parseInt(m.quantity) <= 0 ? '<span style="color:red;">Out of Stock</span>' : m.quantity;

      row.classList.add(rowClass);
      row.innerHTML = `
        <td>${m.medId}</td>
        <td>${m.batchNo}</td>
        <td>${m.medName}</td>
        <td>${m.manfName}</td>
        <td>${m.manfDate}</td>
        <td>${m.expiry}</td>
        <td>${m.buyingCost}</td>
        <td>${m.sellingCost}</td>
        <td>${stockText}</td>
        <td>${m.shopOwnerId}</td>
        <td><button class="btn-action delete-btn" onclick="deleteMedicine('${m.medId}')">🗑️</button></td>`;
      tbody.appendChild(row);
    });
  }

  window.deleteMedicine = function (medId) {
    if (!confirm("Are you sure you want to delete this medicine?")) return;
    const medicines = getData("medicines").filter(m => m.medId !== medId);
    saveData("medicines", medicines);
    alert("🗑️ Medicine deleted successfully!");
    renderMedicineStock();
    renderMedicineDropdown();
  };

  function renderMedicineDropdown() {
    if (!medSelect) return;
    medSelect.innerHTML = `<option value="">Select Medicine</option>`;
    const medicines = getData("medicines");
    const today = new Date();

    medicines.forEach(m => {
      if (!m.medName || parseInt(m.quantity) <= 0) return;
      const expiry = new Date(m.expiry);
      const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

      const option = document.createElement("option");
      option.value = m.medId;
      option.textContent = `${m.medName} (Batch: ${m.batchNo}) - ₹${m.sellingCost}`;
      option.style.color = diffDays <= 0 ? "red" : diffDays <= 30 ? "orange" : "";
      option.dataset.price = m.sellingCost;
      medSelect.appendChild(option);
    });
  }

  function updateTotal() {
    const price = parseFloat(medSelect.selectedOptions[0]?.dataset.price || 0);
    const qty = parseInt(qtyInput.value || 0);
    totalInput.value = (price * qty).toFixed(2);
  }

  medSelect?.addEventListener("change", updateTotal);
  qtyInput?.addEventListener("input", updateTotal);

  billingForm?.addEventListener("submit", e => {
    e.preventDefault();
    const selected = medSelect.selectedOptions[0];
    if (!selected) return alert("Please select a medicine!");

    const quantity = parseInt(qtyInput.value);
    if (quantity <= 0) return alert("Enter a valid quantity!");

    const bill = {
      medId: selected.value,
      medName: selected.textContent.split(" (")[0],
      quantity,
      totalAmount: parseFloat(totalInput.value),
      shopOwnerId: document.getElementById("billShopOwnerId").value.trim(),
      customerName: document.getElementById("customerName").value.trim(),
      date: new Date().toISOString()
    };

    const bills = getData("bills");
    bills.push(bill);
    saveData("bills", bills);

    updateStockAfterBilling(selected.value, quantity);
    renderSalesReport();

    alert("✅ Bill created successfully!");
    billingForm.reset();
    totalInput.value = "";
  });

  function updateStockAfterBilling(medId, qty) {
    const medicines = getData("medicines");
    const med = medicines.find(m => m.medId === medId);
    if (med) {
      med.quantity = Math.max(0, parseInt(med.quantity) - qty);
      saveData("medicines", medicines);
    }
    renderMedicineStock();
    renderMedicineDropdown();
  }

  function renderSalesReport(filter = "1week") {
    const salesBody = document.getElementById("salesBody");
    const totalRevenue = document.getElementById("totalRevenue");
    const salesFilter = document.getElementById("salesFilter");
    const allSales = getData("bills");
    const now = new Date();
    const filtered = allSales.filter(s => {
      const diff = (now - new Date(s.date)) / (1000 * 60 * 60 * 24);
      if (filter === "1week") return diff <= 7;
      if (filter === "1month") return diff <= 30;
      if (filter === "6months") return diff <= 182;
      if (filter === "1year") return diff <= 365;
      return true;
    });

    salesBody.innerHTML = "";
    if (filtered.length === 0) {
      salesBody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:#777;">No sales found</td></tr>`;
      totalRevenue.textContent = `Total Sales Amount: ₹0`;
      return;
    }

    let total = 0;
    filtered.forEach((s, i) => {
      total += s.totalAmount;
      salesBody.innerHTML += `
        <tr>
          <td>${i + 1}</td>
          <td>${s.medName}</td>
          <td>${s.shopOwnerId}</td>
          <td>${s.customerName}</td>
          <td>${s.quantity}</td>
          <td>₹${s.totalAmount.toFixed(2)}</td>
          <td>${new Date(s.date).toLocaleString()}</td>
        </tr>`;
    });
    totalRevenue.textContent = `Total Sales Amount: ₹${total.toFixed(2)}`;

    salesFilter?.addEventListener("change", () => renderSalesReport(salesFilter.value));
  }

  // Initial render
  renderMedicineStock();
  renderMedicineDropdown();
  renderSalesReport();
});

/* ======================================================
   🚪 LOGOUT + DARK MODE
====================================================== */
function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
}

const darkToggle = document.getElementById("darkModeToggle");
darkToggle?.addEventListener("change", () => {
  document.body.classList.toggle("dark-mode", darkToggle.checked);
  localStorage.setItem("theme", darkToggle.checked ? "dark" : "light");
});

window.addEventListener("DOMContentLoaded", () => {
  const theme = localStorage.getItem("theme");
  if (theme === "dark") {
    document.body.classList.add("dark-mode");
    if (darkToggle) darkToggle.checked = true;
  }
});

