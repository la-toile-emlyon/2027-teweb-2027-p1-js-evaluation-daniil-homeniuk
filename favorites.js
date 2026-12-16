const folderName = "smartphones";
let favorites = getFavorites();

const productsContainer = document.querySelector("#productsContainer");

fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  const favoriteProducts = data.products.filter(product => favorites.includes(product.id));

  favoriteProducts.forEach(product => {
    productsContainer.insertAdjacentHTML("beforeend", createProductCard(product));

    const card = productsContainer.lastElementChild;
    card.classList.add("is-favorite");

    const favoriteButton = card.querySelector(".favorite-button");
    favoriteButton.addEventListener("click", () => {
      favorites = favorites.filter(id => id !== product.id);
      saveFavorites(favorites);
      updateCounts();
      bump(favoritesCount);
      removeWithAnimation(card);
    });

    const cartButton = card.querySelector(".add-to-cart");
    cartButton.addEventListener("click", () => addToCart(product.id, cartButton));
  });
});
