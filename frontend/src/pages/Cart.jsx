import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from "../components/CartItem";

export default function Cart() {
  const { cart, updateQty, removeItem } = useContext(CartContext);

  return (
    <div>
      <h2>Your Cart</h2>
      {cart.map((item, index) => (
        <CartItem
          key={index}
          item={item}
          updateQty={updateQty}
          removeItem={removeItem}
        />
      ))}
    </div>
  );
}