const folderName = "smartphones";
let cart = getCart();
let products = [];

const cartContainer = document.querySelector("#cartContainer");
const cartSummary = document.querySelector(".cart-summary");
const cartTotal = document.querySelector("#cart-total");
const payButton = document.querySelector("#pay-button");

const showMessage = (message) => {
  cartContainer.innerHTML = `<p>${message}</p>`;
  cartSummary.classList.add("hidden");
}

const updateTotal = () => {
  const total = cart.reduce((sum, item) => {
    const product = products.find(product => product.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);
  cartTotal.textContent = `${total.toFixed(2)} €`;
}

fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  products = data.products;

  if (cart.length === 0) {
    showMessage("Votre panier est vide.");
    return;
  }

  cart.forEach(item => {
    const product = products.find(product => product.id === item.id);

    cartContainer.insertAdjacentHTML("beforeend", `
      <article class="cart-item">
        <img src="${product.thumbnail}" alt="${product.title}, vue de face">
        <h3>${product.title}</h3>
        <p class="cart-item-price">${product.price} €</p>
        <label>
          Quantité
          <input type="number" min="1" max="${product.stock}" value="${item.quantity}">
        </label>
        <button class="button button-primary" type="button">Supprimer</button>
      </article>
    `);

    const row = cartContainer.lastElementChild;

    row.querySelector("input").addEventListener("change", (event) => {
      item.quantity = Number(event.target.value);
      saveCart(cart);
      updateCounts();
      updateTotal();
      bump(cartCount);
      bump(cartTotal);
    });

    row.querySelector("button").addEventListener("click", () => {
      cart = cart.filter(cartItem => cartItem.id !== item.id);
      saveCart(cart);
      updateCounts();
      updateTotal();
      bump(cartCount);
      bump(cartTotal);
      removeWithAnimation(row);
      if (cart.length === 0) {
        setTimeout(() => showMessage("Votre panier est vide."), 300);
      }
    });
  });

  updateTotal();
  cartSummary.classList.remove("hidden");
});

payButton.addEventListener("click", () => {
  cart = [];
  saveCart(cart);
  updateCounts();
  bump(cartCount);
  showMessage("Merci pour votre commande !");
});
