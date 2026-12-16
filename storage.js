const getFavorites = () => JSON.parse(localStorage.getItem("favorites")) || [];
const saveFavorites = (list) => localStorage.setItem("favorites", JSON.stringify(list));

const getCart = () => JSON.parse(localStorage.getItem("cart")) || [];
const saveCart = (list) => localStorage.setItem("cart", JSON.stringify(list));
