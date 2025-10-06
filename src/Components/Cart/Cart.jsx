import React from "react";
import "../Bottle/Bottle.css";

const Cart = ({ cart, handleRemFromCart }) => {
  return (
    <div className='cart-container' >
      {cart.map((bottle) => (
        <div key={bottle.id} className="bottle-card" >
          <img className="bottle-card-img" src={bottle.img}></img>
          <h3>Product Name: {bottle.name} </h3>
          <button onClick={()=>handleRemFromCart(bottle.id)}>X</button>
        </div>
      ))}
    </div>
  );
};
export default Cart;
