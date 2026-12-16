const folderName = "smartphones";
let favorites = getFavorites();

const productsContainer = document.querySelector("#productsContainer");

const showEmptyMessage = () => {
  productsContainer.innerHTML = "<p>Vous n’avez pas encore de favoris.</p>";
}

fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  const favoriteProducts = data.products.filter(product => favorites.includes(product.id));

  if (favoriteProducts.length === 0) {
    showEmptyMessage();
    return;
  }

  favoriteProducts.forEach(product => {
    productsContainer.insertAdjacentHTML("beforeend", createProductCard(product));

    const card = productsContainer.lastElementChild;
    createCarousel(card.querySelector(".product-image"), product.images);
    card.classList.add("is-favorite");

    const favoriteButton = card.querySelector(".favorite-button");
    favoriteButton.addEventListener("click", () => {
      favorites = favorites.filter(id => id !== product.id);
      saveFavorites(favorites);
      updateCounts();
      bump(favoritesCount);
      removeWithAnimation(card);
      if (favorites.length === 0) {
        setTimeout(showEmptyMessage, 300);
      }
    });

    const cartButton = card.querySelector(".add-to-cart");
    cartButton.addEventListener("click", () => addToCart(product.id, cartButton));
  });
});
