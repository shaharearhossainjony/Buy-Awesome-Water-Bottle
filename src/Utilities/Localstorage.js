const getCarFromLocalStorage = () => {
  const storedCartString = localStorage.getItem("cart");

  if (storedCartString) {
    const storedCart = JSON.parse(storedCartString);
    return storedCart;
  }
  return [];
};
const saveCartToLocalStorage = (cart) => {
  const cartStringified = JSON.stringify(cart);
  localStorage.setItem("cart", cartStringified);
};
const addItemToLocalStorage = (id) => {
  const cart = getCarFromLocalStorage();
  // cart.push(id);

  const newCart = [...cart, id];

  saveCartToLocalStorage(newCart);
};

const remFromLocalStorage = id =>{
  const storedCart = getCarFromLocalStorage();
  const remainingCart =storedCart.filter(storedId => storedId !== id);
  saveCartToLocalStorage(remainingCart);


}

export { getCarFromLocalStorage as  getStoreCart, addItemToLocalStorage  as addToStoreCart, remFromLocalStorage };
