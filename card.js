const createProductCard = (product) => {
  return `
    <article class="product-card">
      <div class="product-image">
        <a href="product.html?id=${product.id}">
          <img src="${product.thumbnail}" alt="${product.title}, vue de face">
        </a>
        ${carouselButtons}
        <div class="favorite-button-wrapper hidden">
          <button class="favorite-button" type="button" aria-label="Ajouter ${product.title} aux favoris">
            <i class="fa-regular fa-heart" aria-hidden="true"></i>
            <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
          </button>
        </div>
      </div>
      <div class="product-info">
        <a href="product.html?id=${product.id}">
          <p class="product-brand">${product.brand}</p>
          <h3>${product.title}</h3>
          <p class="product-description">${product.description}</p>
          <div class="product-meta flex align-center space-between">
            <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${product.rating}</span>
            <span class="product-stock">${product.stock} en stock</span>
          </div>
          <p class="product-price">${formatPrice(product.price)}</p>
        </a>
        <button class="button button-primary add-to-cart" type="button">Ajouter au panier</button>
      </div>
    </article>
  `;
}

const addToCart = (product, button, quantity = 1) => {
  const cart = getCart();
  let item = cart.find(item => item.id === product.id);
  if (!item) {
    item = { id: product.id, quantity: 0 };
    cart.push(item);
  }

  if (item.quantity + quantity > product.stock) {
    showOnButton(button, "error", "Stock insuffisant");
    return;
  }

  item.quantity += quantity;
  saveCart(cart);
  updateCounts();
  bump(cartCount);
  showOnButton(button, "added", `<i class="fa-solid fa-check" aria-hidden="true"></i> Ajouté (${item.quantity} dans le panier)`);
}

const showOnButton = (button, className, html) => {
  if (!button.originalHTML) {
    button.originalHTML = button.innerHTML;
  }
  button.classList.remove("added", "error");
  button.classList.add(className);
  button.innerHTML = html;
  clearTimeout(button.timer);
  button.timer = setTimeout(() => {
    button.classList.remove(className);
    button.innerHTML = button.originalHTML;
  }, 1500);
}
