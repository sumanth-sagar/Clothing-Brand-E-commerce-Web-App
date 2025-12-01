export default function CartItem({ item, updateQty, removeItem }) {
  return (
    <div>
      <h3>{item.product.name}</h3>
      <p>Size: {item.size}</p>
      <p>Price: ₹{item.product.price}</p>

      <button onClick={() => updateQty(item.product._id, item.size, -1)}>-</button>
      {item.quantity}
      <button onClick={() => updateQty(item.product._id, item.size, +1)}>+</button>

      <button onClick={() => removeItem(item.product._id, item.size)}>Remove</button>
    </div>
  );
}