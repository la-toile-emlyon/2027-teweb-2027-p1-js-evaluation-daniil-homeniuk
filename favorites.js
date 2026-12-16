const folderName = "smartphones";
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const productsContainer = document.querySelector("#productsContainer");
const favoritesCount = document.querySelector("#favorites-count");
favoritesCount.textContent = favorites.length;

fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  const favoriteProducts = data.products.filter(product => favorites.includes(product.id));

  favoriteProducts.forEach(product => {
    productsContainer.insertAdjacentHTML("beforeend", createProductCard(product));

    const card = productsContainer.lastElementChild;
    card.classList.add("is-favorite");

    const favoriteButton = card.querySelector(".favorite-button");
    favoriteButton.addEventListener("click", () => {
      favorites = favorites.filter(id => id !== product.id);
      localStorage.setItem("favorites", JSON.stringify(favorites));
      favoritesCount.textContent = favorites.length;
      bump(favoritesCount);
      removeWithAnimation(card);
    });

    const cartButton = card.querySelector(".add-to-cart");
    cartButton.addEventListener("click", () => addToCart(product.id, cartButton));
  });
});
