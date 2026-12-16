const favoritesCount = document.querySelector("#favorites-count");
const cartCount = document.querySelector("#cart-count");

const updateCounts = () => {
  favoritesCount.textContent = getFavorites().length;
  cartCount.textContent = getCart().reduce((sum, item) => sum + item.quantity, 0);
}

const formatPrice = (price) => price.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });

const bump = (element) => {
  element.classList.remove("bump");
  void element.offsetWidth;
  element.classList.add("bump");
}

const removeWithAnimation = (element) => {
  element.classList.add("removing");
  element.addEventListener("animationend", () => element.remove(), { once: true });
}

const createCarousel = (container, images) => {
  const img = container.querySelector("img");
  let index = 0;

  const show = (newIndex) => {
    index = (newIndex + images.length) % images.length;
    img.src = images[index];
  }

  container.querySelector(".carousel-prev").addEventListener("click", () => show(index - 1));
  container.querySelector(".carousel-next").addEventListener("click", () => show(index + 1));

  return show;
}

const carouselButtons = `
  <button class="carousel-button carousel-prev" type="button" aria-label="Image précédente">
    <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
  </button>
  <button class="carousel-button carousel-next" type="button" aria-label="Image suivante">
    <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
  </button>
`;

updateCounts();
