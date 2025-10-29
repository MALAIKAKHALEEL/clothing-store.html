let cart = JSON.parse(localStorage.getItem('cart')) || [];

function renderCart() {
  const cartItemsContainer = document.getElementById('cart-items');
  const totalPriceEl = document.getElementById('total-price');
  const emptyCartEl = document.getElementById('empty-cart');

  cartItemsContainer.innerHTML = '';

  if (cart.length === 0) {
    emptyCartEl.style.display = 'block';
    totalPriceEl.textContent = '0';
    return;
  } else {
    emptyCartEl.style.display = 'none';
  }

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    const itemDiv = document.createElement('div');
    itemDiv.className = 'cart-item';

    itemDiv.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-details">
        <h2>${item.name}</h2>
        <p>Quantity: <span class="quantity">${item.quantity}</span></p>
        <p>Price: Rs. <span class="price">${item.price}</span></p>
      </div>
      <button class="remove-btn" data-index="${index}">
        <i class="fas fa-trash"></i> Remove
      </button>
    `;

    cartItemsContainer.appendChild(itemDiv);
  });

  totalPriceEl.textContent = total;

  // Add remove event
  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      const index = e.currentTarget.getAttribute("data-index");
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
    });
  });
}

// Checkout logic
document.addEventListener("DOMContentLoaded", () => {
  renderCart();

  const checkoutBtn = document.querySelector('.cart-summary .hero-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      alert("Thank you for your purchase!");
      localStorage.removeItem("cart");
      cart = [];
      renderCart();
    });
  }
});