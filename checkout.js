function processCheckout(details) {
  if (!localStorage.getItem('loggedIn')) {
    alert('Please log in to continue');
    return;
  }
  // Save order
  localStorage.setItem('lastOrder', JSON.stringify({
    details,
    cart,
    total: getCartTotal(),
  }));
  cart = [];
  localStorage.removeItem('cart');
  alert('Order placed successfully');
}function getCartTotal() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function processCheckout(details) {
  if (!localStorage.getItem('loggedIn')) {
    alert('Please log in to continue');
    return;
  }

  localStorage.setItem('lastOrder', JSON.stringify({
    details,
    cart,
    total: getCartTotal(),
  }));

  cart = [];
  localStorage.removeItem('cart');
  alert('Order placed successfully');
  window.location.href = 'invoice.html'; // Redirect if needed
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById('checkout-form');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const formData = new FormData(form);
    const details = {
      name: formData.get('name'),
      email: formData.get('email'),
      address: formData.get('address'),
      payment: formData.get('payment')
    };

    processCheckout(details);
  });
});
