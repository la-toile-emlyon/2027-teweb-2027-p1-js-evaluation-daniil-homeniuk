const folderName = "smartphones";
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartContainer = document.querySelector("#cartContainer");
const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
document.querySelector("#favorites-count").textContent = favorites.length;

const updateCartCount = () => {
  document.querySelector("#cart-count").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}
updateCartCount();

fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  cart.forEach(item => {
    const product = data.products.find(product => product.id === item.id);

    cartContainer.insertAdjacentHTML("beforeend", `
      <article class="cart-item flex align-center space-between">
        <img src="${product.thumbnail}" alt="${product.title}, vue de face" width="80">
        <h3>${product.title}</h3>
        <p>${product.price} €</p>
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
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCount();
    });

    row.querySelector("button").addEventListener("click", () => {
      cart = cart.filter(cartItem => cartItem.id !== item.id);
      localStorage.setItem("cart", JSON.stringify(cart));
      row.classList.add("removing");
      row.addEventListener("animationend", () => row.remove(), { once: true });
      updateCartCount();
    });
  });
});
