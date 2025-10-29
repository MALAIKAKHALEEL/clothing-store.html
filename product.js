// Load and render products
fetch('data/product.json')
  .then(res => res.json())
  .then(products => {
    const productList = document.getElementById('product-list');

    products.forEach(product => {
      const productCard = document.createElement('div');
      productCard.classList.add('product-card');

      productCard.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <p>
          ${product.salePrice 
            ? `<span class="sale">Rs. ${product.salePrice}</span> <del>Rs. ${product.price}</del>` 
            : `Rs. ${product.price}`}
        </p>
        <button class="add-to-cart-btn">Add to Cart</button>
      `;

      productCard.querySelector('.add-to-cart-btn').addEventListener('click', () => {
        addToCart({
          id: product.id || Date.now(),
          name: product.name,
          price: product.salePrice || product.price,
          image: product.image,
        });
      });

      productList.appendChild(productCard);
    });
  })
  .catch(error => console.error("Error loading products:", error));

// Add product to localStorage cart
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const index = cart.findIndex(item => item.name === product.name);

  if (index > -1) {
    cart[index].quantity += 1;
  } else {
    product.quantity = 1;
    cart.push(product);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} added to cart!`);
}
