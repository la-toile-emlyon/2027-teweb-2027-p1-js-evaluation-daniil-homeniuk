const favoritesCount = document.querySelector("#favorites-count");
const cartCount = document.querySelector("#cart-count");

const updateCounts = () => {
  favoritesCount.textContent = getFavorites().length;
  cartCount.textContent = getCart().reduce((sum, item) => sum + item.quantity, 0);
}

const bump = (element) => {
  element.classList.remove("bump");
  void element.offsetWidth;
  element.classList.add("bump");
}

const removeWithAnimation = (element) => {
  element.classList.add("removing");
  element.addEventListener("animationend", () => element.remove(), { once: true });
}

updateCounts();
