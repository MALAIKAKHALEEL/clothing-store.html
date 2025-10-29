// Load existing cart or create an empty array
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Function to add product to cart
function addToCart(product) {
  const existingIndex = cart.findIndex(item => item.name === product.name);

  if (existingIndex > -1) {
    // If product already exists, increase quantity
    cart[existingIndex].quantity += 1;
  } else {
    // Add new product
    product.quantity = 1;
    cart.push(product);
  }

  // Save updated cart to localStorage
  localStorage.setItem("cart", JSON.stringify(cart));

  // Optional: Notify user
  alert(`${product.name} added to cart!`);
}

// Listen for "Add to Cart" button clicks
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".add-to-cart-btn");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const product = {
        name: button.getAttribute("data-name"),
        price: parseInt(button.getAttribute("data-price")),
        image: button.getAttribute("data-image")
      };

      addToCart(product);
    });
  });
});
<button onclick="addToCart({
  id: 1,
  name: 'Pink Dress',
  price: 1500,
  image: 'images/products/pink-dress.jpg'
})">
  Add to Cart
</button>
