function loadMedicines() {
  let medicines = JSON.parse(localStorage.getItem("medicines")) || [];
  const tbody = document.getElementById("medicineTableBody");
  tbody.innerHTML = "";

  medicines.forEach((med, index) => {
    let row = `<tr>
      <td>${med.name}</td>
      <td>${med.batch}</td>
      <td>${med.qty}</td>
      <td>${med.expiry}</td>
      <td><button onclick="sellMedicine(${index})">Sell 1</button></td>
    </tr>`;
    tbody.innerHTML += row;
  });
}

document.getElementById("addMedicineForm")?.addEventListener("submit", function (e) {
  e.preventDefault();
  let medicines = JSON.parse(localStorage.getItem("medicines")) || [];
  const name = document.getElementById("medName").value;
  const batch = document.getElementById("batchNo").value;
  const qty = parseInt(document.getElementById("quantity").value);
  const expiry = document.getElementById("expiry").value;

  medicines.push({ name, batch, qty, expiry });
  localStorage.setItem("medicines", JSON.stringify(medicines));
  loadMedicines();
});

function sellMedicine(index) {
  let medicines = JSON.parse(localStorage.getItem("medicines")) || [];
  if (medicines[index].qty > 0) {
    medicines[index].qty -= 1;
    localStorage.setItem("medicines", JSON.stringify(medicines));
    loadMedicines();
  }
}

window.onload = loadMedicines;


// User Verification Form
const verifyForm = document.getElementById("verifyForm");
if (verifyForm) {
  verifyForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const user = {
      id: "U" + Date.now(), // simple ID
      firstName: document.getElementById("firstName").value,
      middleName: document.getElementById("middleName").value,
      lastName: document.getElementById("lastName").value,
      shop: document.getElementById("businessName").value,
      city: document.getElementById("city").value,
      country: document.getElementById("country").value,
      aadhaar: document.getElementById("aadhaar").value,
      gst: document.getElementById("gst").value,
      pan: document.getElementById("pan").value,
      drugLicense: document.getElementById("drugLicense").value,
      phone: document.getElementById("phone").value,
      requestDate: new Date().toISOString().split("T")[0],
      status: "Pending",
      uploadedDocs: [
        { name: "Aadhaar Card", file: "assets/docs/aadhaar-sample.png" },
        { name: "PAN Card", file: "assets/docs/pan-sample.png" },
        { name: "GST Certificate", file: "assets/docs/gst-sample.png" },
        { name: "Drug License", file: "assets/docs/drug-license-sample.png" }
      ]
    };

    let requests = JSON.parse(localStorage.getItem("verificationRequests")) || [];
    requests.push(user);
    localStorage.setItem("verificationRequests", JSON.stringify(requests));

    alert("✅ Your verification request has been submitted.");
    verifyForm.reset();
  });
}









