const folderName = "smartphones";
let cart = getCart();

const cartContainer = document.querySelector("#cartContainer");

const showEmptyMessage = () => {
  cartContainer.innerHTML = "<p>Votre panier est vide.</p>";
}

fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  if (cart.length === 0) {
    showEmptyMessage();
    return;
  }

  cart.forEach(item => {
    const product = data.products.find(product => product.id === item.id);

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
      bump(cartCount);
    });

    row.querySelector("button").addEventListener("click", () => {
      cart = cart.filter(cartItem => cartItem.id !== item.id);
      saveCart(cart);
      updateCounts();
      bump(cartCount);
      removeWithAnimation(row);
      if (cart.length === 0) {
        setTimeout(showEmptyMessage, 300);
      }
    });
  });
});
