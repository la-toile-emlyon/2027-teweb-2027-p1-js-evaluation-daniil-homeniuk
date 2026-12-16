const folderName = "smartphones";
let products;
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const productsContainer = document.querySelector("#productsContainer");
const sortSelect = document.querySelector("#sort-products");
const brandInputs = document.querySelectorAll('input[name="brand"]');
const maxPriceInput = document.querySelector("#max-price");
const maxPriceHint = document.querySelector('label[for="max-price"] .control-hint');
const searchInput = document.querySelector("#search-products");
const searchButton = document.querySelector(".search-fields button");
const favoritesCount = document.querySelector("#favorites-count");

fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;

  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
  displayProducts(products);
  favoritesCount.textContent = favorites.length;

  sortSelect.addEventListener("change", updateProducts);
  brandInputs.forEach(input => input.addEventListener("change", updateProducts));
  maxPriceInput.addEventListener("input", updateProducts);
  searchInput.addEventListener("input", updateProducts);
  searchButton.addEventListener("click", updateProducts);
});

const displayProducts = (list) => {
  productsContainer.innerHTML = "";

  if (list.length === 0) {
    productsContainer.innerHTML = "<p>Aucun produit ne correspond à votre recherche.</p>";
    return;
  }

  list.forEach(product => {
    productsContainer.insertAdjacentHTML("beforeend", createProductCard(product));

    const card = productsContainer.lastElementChild;
    if (favorites.includes(product.id)) {
      card.classList.add("is-favorite");
    }

    const favoriteButton = card.querySelector(".favorite-button");
    favoriteButton.addEventListener("click", () => {
      card.classList.toggle("is-favorite");
      if (favorites.includes(product.id)) {
        favorites = favorites.filter(id => id !== product.id);
      } else {
        favorites.push(product.id);
      }
      localStorage.setItem("favorites", JSON.stringify(favorites));
      favoritesCount.textContent = favorites.length;
      bump(favoritesCount);
    });

    const cartButton = card.querySelector(".add-to-cart");
    cartButton.addEventListener("click", () => addToCart(product.id, cartButton));
  });
}

const updateProducts = () => {
  const brand = document.querySelector('input[name="brand"]:checked').value;
  const maxPrice = Number(maxPriceInput.value);
  const search = searchInput.value.trim().toLowerCase();

  maxPriceHint.textContent = `(${maxPrice} €)`;

  let list = products.filter(product =>
    (brand === "" || product.brand === brand) &&
    product.price <= maxPrice &&
    product.title.toLowerCase().includes(search)
  );

  switch (sortSelect.value) {
    case "price-ascending":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-descending":
      list.sort((a, b) => b.price - a.price);
      break;
    case "rating-ascending":
      list.sort((a, b) => a.rating - b.rating);
      break;
    case "rating-descending":
      list.sort((a, b) => b.rating - a.rating);
      break;
    case "alphabetical":
      list.sort((a, b) => a.title.localeCompare(b.title));
      break;
  }

  displayProducts(list);
}
