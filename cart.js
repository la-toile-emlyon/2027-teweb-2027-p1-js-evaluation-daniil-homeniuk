const folderName = "smartphones";
let cart = getCart();
let products = [];

const cartContainer = document.querySelector("#cartContainer");
const cartSummary = document.querySelector(".cart-summary");
const cartTotal = document.querySelector("#cart-total");
const payButton = document.querySelector("#pay-button");const clearButton = document.querySelector("#clear-cart-button");

const findProduct = (id) => products.find(product => product.id === id);

const showMessage = (message) => {
  cartContainer.innerHTML = `<p>${message}</p>`;
  cartSummary.classList.add("hidden");
}

const updateTotal = () => {
  const total = cart.reduce((sum, item) => sum + findProduct(item.id).price * item.quantity, 0);
  cartTotal.textContent = formatPrice(total);
}

const saveAndUpdate = () => {
  saveCart(cart);
  updateCounts();
  updateTotal();
  bump(cartCount);
  bump(cartTotal);
}

const emptyCart = (message) => {
  cart = [];
  saveCart(cart);
  updateCounts();
  bump(cartCount);
  showMessage(message);
}

const displayCartItem = (item) => {
  const product = findProduct(item.id);

  cartContainer.insertAdjacentHTML("beforeend", `
    <article class="cart-item">
      <img src="${product.thumbnail}" alt="${product.title}, vue de face">
      <h3>${product.title}</h3>
      <p class="cart-item-price">${formatPrice(product.price)}</p>
      <div class="quantity-control">
        <button class="quantity-minus" type="button" aria-label="Diminuer la quantité">−</button>
        <span class="quantity-value"></span>
        <button class="quantity-plus" type="button" aria-label="Augmenter la quantité">+</button>
      </div>
      <p class="cart-item-subtotal"></p>
      <button class="button button-primary remove-button" type="button">Supprimer</button>
    </article>
  `);

  const row = cartContainer.lastElementChild;
  const minusButton = row.querySelector(".quantity-minus");
  const plusButton = row.querySelector(".quantity-plus");

  const updateRow = () => {
    row.querySelector(".quantity-value").textContent = item.quantity;
    row.querySelector(".cart-item-subtotal").textContent = formatPrice(product.price * item.quantity);
    minusButton.disabled = item.quantity <= 1;
    plusButton.disabled = item.quantity >= product.stock;
  }
  updateRow();

  minusButton.addEventListener("click", () => {
    item.quantity--;
    updateRow();
    saveAndUpdate();
  });

  plusButton.addEventListener("click", () => {
    item.quantity++;
    updateRow();
    saveAndUpdate();
  });

  row.querySelector(".remove-button").addEventListener("click", () => {
    cart = cart.filter(cartItem => cartItem.id !== item.id);
    saveAndUpdate();
    removeWithAnimation(row);
    if (cart.length === 0) {
      setTimeout(() => showMessage("Votre panier est vide."), 300);
    }
  });
}

fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  products = data.products;

  if (cart.length === 0) {
    showMessage("Votre panier est vide.");
    return;
  }

  cart.forEach(displayCartItem);
  updateTotal();
  cartSummary.classList.remove("hidden");
});

clearButton.addEventListener("click", () => {
  if (confirm("Vider le panier ?")) {
    emptyCart("Votre panier est vide.");
  }
});

payButton.addEventListener("click", () => emptyCart("Merci pour votre commande !"));
