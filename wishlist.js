let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

function addToWishlist(product) {
  wishlist.push(product);
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function removeFromWishlist(index) {
  wishlist.splice(index, 1);
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function displayWishlist() {
  const container = document.getElementById('wishlist-items');
  container.innerHTML = '';
  wishlist.forEach((item, i) => {
    const div = document.createElement('div');
    div.textContent = `${item.name} - $${item.price}`;
    container.appendChild(div);
  });
}
