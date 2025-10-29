document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.add-to-cart');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const product = {
        name: btn.dataset.name,
        price: parseFloat(btn.dataset.price),
        quantity: 1
      };
      addToCart(product);
      alert(`${product.name} added to cart!`);
    });
  });
});
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  const index = cart.findIndex(item => item.id === product.id);

  if (index !== -1) {
    cart[index].quantity += 1;
  } else {
    product.quantity = 1;
    cart.push(product);
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${product.name} added to cart`);
}
