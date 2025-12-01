import { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product, size) => {
    setCart((prev) => [...prev, { product, size, quantity: 1 }]);
  };

  const updateQty = (id, size, val) => {
    setCart((prev) =>
      prev.map((item) =>
        item.product._id === id && item.size === size
          ? { ...item, quantity: Math.max(1, item.quantity + val) }
          : item
      )
    );
  };

  const removeItem = (id, size) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.product._id === id && item.size === size)
      )
    );
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQty, removeItem }}>
      {children}
    </CartContext.Provider>
  );
}