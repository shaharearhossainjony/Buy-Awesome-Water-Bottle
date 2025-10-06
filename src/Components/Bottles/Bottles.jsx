import React, { useState, useEffect } from "react";
import Bottle from "../Bottle/Bottle";
import "./Bottles.css";
// import { addToStoreCart, getStoreCart } from "../../Utilities/Localstorage";
import { addToStoreCart, getStoreCart, remFromLocalStorage } from "../../Utilities/Localstorage";

import Cart from '../Cart/Cart'

const Bottles = ({ bottlesPromise }) => {
  const [bottles, setBottles] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    bottlesPromise.then(data => setBottles(data));
  }, [bottlesPromise]);

  useEffect(() => {
    if (bottles.length === 0) return;

    const storedCartIds = getStoreCart();
    const storedCart = [];

    for (const id of storedCartIds) {
      const cartBottle = bottles.find(bottle => bottle.id === id);
      if (cartBottle) {
        storedCart.push(cartBottle);
      }
    }

    setCart(storedCart);
  }, [bottles]);

  const handleAddToCart = (bottle) => {
    const newCart = [...cart, bottle];
    setCart(newCart);
    addToStoreCart(bottle.id);
  };

  const handleRemFromCart =(id)=>{
    console.log('rem item')
    const remainingCart =cart.filter(bottle=>bottle.id !== id);
    setCart(remainingCart);
    remFromLocalStorage(id);


  }

  return (
    <div>
      <h1>All Bottles : {bottles.length}</h1>
      <p>Added to cart : {cart.length}</p>
      <Cart cart={cart} handleRemFromCart={handleRemFromCart} ></Cart>

      <div className="bottles-container">
        {bottles.map((bottle) => (
          <Bottle
            key={bottle.id}
            bottle={bottle}
            handleAddToCart={() => handleAddToCart(bottle)}
          />
        ))}
      </div>
    </div>
  );
};

export default Bottles;
