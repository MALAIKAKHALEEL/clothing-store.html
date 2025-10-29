document.addEventListener("DOMContentLoaded", () => {
  const order = JSON.parse(localStorage.getItem("lastOrder"));
  if (!order) {
    alert("No order found");
    return;
  }

  // Destructure user details
  const { name, address } = order.details;

  // Fill billing/delivery address
  document.getElementById("billing-name").textContent = name;
  document.getElementById("delivery-name").textContent = name;
  document.getElementById("billing-address").textContent = address;
  document.getElementById("delivery-address").textContent = address;

  // Generate invoice number and date
  const invoiceNo = Math.floor(Math.random() * 900 + 100); // 3-digit random number
  document.getElementById("invoice-no").textContent = invoiceNo;
  document.getElementById("invoice-date").textContent = new Date().toLocaleDateString();

  // Fill total price
  document.getElementById("total-amount").textContent = order.total;

  // Generate item rows in invoice table
  const tbody = document.getElementById("invoice-items");
order.cart.forEach(item => {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>
      <a href="${item.image}" target="_blank">
        <img src="${item.image}" alt="${item.name}" class="invoice-img" />
      </a>
      <div>${item.name}</div>
    </td>
    <td>${item.quantity}</td>
    <td>Rs. ${item.price}</td>
    <td>Rs. ${item.price * item.quantity}</td>
  `;
  tbody.appendChild(row);
});


  // Screenshot download button logic
  const downloadBtn = document.getElementById("download-btn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      const invoice = document.querySelector("#invoice-card");
      if (invoice) {
        html2canvas(invoice).then(canvas => {
          const link = document.createElement("a");
          link.download = `invoice_${invoiceNo}.png`;
          link.href = canvas.toDataURL("image/png");
          link.click();
        });
      } else {
        alert("Invoice container not found");
      }
    });
  }
});
const lastOrder = JSON.parse(localStorage.getItem('lastOrder'));

const tbody = document.getElementById('invoice-items');
let total = 0;

lastOrder.cart.forEach(item => {
  const row = document.createElement('tr');
  const itemTotal = item.price * item.quantity;
  total += itemTotal;

  row.innerHTML = `
    <td>
      <a href="${item.image}" target="_blank">
        <img src="${item.image}" alt="${item.name}" class="invoice-img" />
      </a>
    </td>
    <td>${item.name}</td>
    <td>${item.quantity}</td>
    <td>Rs. ${item.price}</td>
    <td>Rs. ${itemTotal}</td>
  `;
  tbody.appendChild(row);
});

// Fill other invoice fields...

