const folderName = "smartphones";
const params = new URLSearchParams(document.location.search);
const productId = params.get("id");
const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
document.querySelector("#favorites-count").textContent = favorites.length;
const cart = JSON.parse(localStorage.getItem("cart")) || [];
document.querySelector("#cart-count").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  const product = data.products.find(p => p.id === Number(productId));

  if (!product) {
    document.querySelector(".product-layout").innerHTML = "<p>Ce produit n’existe pas.</p>";
    return;
  }

  displayProduct(product);
});

const displayProduct = (product) => {
  const mainImage = document.querySelector(".product-main-image img");
  mainImage.src = product.images[0];
  mainImage.alt = `${product.title}, vue principale`;

  document.querySelector(".product-thumbnails").innerHTML = product.images
    .map((image, index) => `<img src="${image}" alt="${product.title}, vue ${index + 1}">`)
    .join("");

  document.querySelector(".product-summary .product-brand").textContent = product.brand;
  document.querySelector("#product-title").textContent = product.title;

  const fullStars = Math.round(product.rating);
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    stars += i <= fullStars ? '<i class="fa-solid fa-star"></i>' : '<i class="fa-regular fa-star"></i>';
  }
  const rating = document.querySelector(".product-summary .product-rating");
  rating.setAttribute("aria-label", `Note : ${product.rating} sur 5`);
  rating.querySelector(".rating-stars").innerHTML = stars;
  rating.querySelector("span:last-child").textContent = `${product.rating} / 5`;

  document.querySelector(".product-summary .product-price").textContent = `${product.price} €`;
  const availability = document.querySelector(".product-availability");
  const quantity = document.querySelector("#quantity");
  if (product.stock > 0) {
    availability.innerHTML = `<i class="fa-solid fa-circle-check" aria-hidden="true"></i> En stock — ${product.stock} disponibles`;
    quantity.max = product.stock;
  } else {
    availability.innerHTML = `<i class="fa-solid fa-circle-xmark" aria-hidden="true"></i> Rupture de stock`;
    quantity.disabled = true;
    document.querySelector(".product-add-button").disabled = true;
  }
  document.querySelector(".product-short-description").textContent = product.description;
  document.querySelector(".product-reference").textContent = `Référence produit : ${product.id}`;
}
