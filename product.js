const folderName = "smartphones";
const params = new URLSearchParams(document.location.search);
const productId = params.get("id");

fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  const product = data.products.find(p => p.id === Number(productId));

  if (!product) {
    document.querySelector(".product-layout").innerHTML = "<p>Ce produit n’existe pas.</p>";
    return;
  }

  displayProduct(product);

  const addButton = document.querySelector(".product-add-button");
  const quantityInput = document.querySelector("#quantity");
  addButton.addEventListener("click", () => {
    addToCart(product, addButton, Number(quantityInput.value));
  });
});

const displayProduct = (product) => {
  const mainImage = document.querySelector(".product-main-image img");
  mainImage.src = product.images[0];
  mainImage.alt = `${product.title}, vue principale`;

  const thumbnails = document.querySelector(".product-thumbnails");
  thumbnails.innerHTML = product.images
    .map((image, index) => `<img src="${image}" alt="${product.title}, vue ${index + 1}">`)
    .join("");

  const show = createCarousel(document.querySelector(".product-main-image"), product.images);
  thumbnails.querySelectorAll("img").forEach((thumbnail, index) => {
    thumbnail.addEventListener("click", () => show(index));
  });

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

  document.querySelector(".product-summary .product-price").textContent = formatPrice(product.price);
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
