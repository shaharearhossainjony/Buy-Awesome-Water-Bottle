// import { use } from "react";
import "./Bottle.css";

export default function Bottle({ bottle, handleAddToCart }) {
  const { img, name, price, stock } = bottle;

  return (
    <div className="bottle-card">
      <img className="bottle-card-img" src={img}></img>
      <h3>Bottle Brand :{name}</h3>
      <h5>Price: $ {price}</h5>
      <h5>Remaining : {stock}</h5>
      <button onClick={handleAddToCart}>Buy Now</button>
    </div>
  );
}
