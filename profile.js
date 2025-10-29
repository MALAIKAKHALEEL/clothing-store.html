document.addEventListener("DOMContentLoaded", () => {
  // 🔐 Check login status
  if (!localStorage.getItem("loggedIn")) {
    alert("Please log in to view your profile");
    window.location.href = "index.html";
    return;
  }

  // 👤 Dummy user data (replace with real data if needed)
  const userProfile = {
    name: "Malaika",
    email: "malaika@example.com"
  };

  // 🔄 Set profile info
  document.getElementById("user-name").innerText = userProfile.name;
  document.getElementById("user-email").innerText = userProfile.email;

  // 🧾 Load last order from localStorage
  const lastOrder = JSON.parse(localStorage.getItem("lastOrder"));
  const orderList = document.getElementById("order-list");

  if (lastOrder && lastOrder.cart.length > 0) {
    const row = document.createElement("tr");
    const orderId = "INV" + Math.floor(Math.random() * 10000);
    const date = new Date().toISOString().split("T")[0];
    const total = "Rs. " + lastOrder.total;

    row.innerHTML = `
      <td>${orderId}</td>
      <td>${date}</td>
      <td>${total}</td>
      <td>Pending</td>
      <td>
        <button class="track-btn">Track</button>
        <button class="invoice-btn">Invoice</button>
      </td>
    `;
    orderList.innerHTML = "";
    orderList.appendChild(row);
  }

  // 🔘 Track & Invoice buttons (if added dynamically)
  document.addEventListener("click", function (e) {
    if (e.target.classList.contains("invoice-btn")) {
      window.location.href = "invoice.html";
    }

    if (e.target.classList.contains("track-btn")) {
      alert("Tracking is not available yet. Coming soon!");
    }

    if (e.target.classList.contains("logout-btn")) {
      localStorage.removeItem("loggedIn");
      alert("You have been logged out.");
      window.location.href = "index.html";
    }
  });

  // ✏️ Edit Profile Toggle
  const editBtn = document.getElementById("edit-btn");
  const editForm = document.getElementById("edit-form");

  editBtn.addEventListener("click", () => {
    editForm.style.display = editForm.style.display === "none" ? "block" : "none";
    document.getElementById("edit-name").value = userProfile.name;
    document.getElementById("edit-email").value = userProfile.email;
  });

  // 💾 Save Profile Changes
  editForm.addEventListener("submit", (e) => {
    e.preventDefault();
    userProfile.name = document.getElementById("edit-name").value;
    userProfile.email = document.getElementById("edit-email").value;
    document.getElementById("user-name").innerText = userProfile.name;
    document.getElementById("user-email").innerText = userProfile.email;
    editForm.style.display = "none";
    alert("Profile updated!");
  });
});
