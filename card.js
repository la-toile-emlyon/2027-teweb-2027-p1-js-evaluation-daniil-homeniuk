const createProductCard = (product) => {
  return `
    <article class="product-card">
      <div class="product-image">
        <a href="product.html?id=${product.id}">
          <img src="${product.thumbnail}" alt="${product.title}, vue de face">
        </a>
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
          <p class="product-price">${product.price} €</p>
        </a>
        <button class="button button-primary add-to-cart" type="button">Ajouter au panier</button>
      </div>
    </article>
  `;
}

const addToCart = (id, button) => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const item = cart.find(item => item.id === id);
  if (item) {
    item.quantity++;
  } else {
    cart.push({ id: id, quantity: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  bump(document.querySelector("#cart-count"));

  button.classList.add("added");
  button.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> Ajouté';
  clearTimeout(button.timer);
  button.timer = setTimeout(() => {
    button.classList.remove("added");
    button.textContent = "Ajouter au panier";
  }, 1500);
}

const bump = (element) => {
  element.classList.remove("bump");
  void element.offsetWidth;
  element.classList.add("bump");
}

const removeWithAnimation = (element) => {
  element.classList.add("removing");
  element.addEventListener("animationend", () => element.remove(), { once: true });
}

const updateCartCount = () => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  document.querySelector("#cart-count").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

updateCartCount();
