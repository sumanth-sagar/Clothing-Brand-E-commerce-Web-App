import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { CartContext } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [size, setSize] = useState("");

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => setProduct(res.data));
  }, []);

  if (!product) return <p>Loading...</p>;

  return (
    <div>
      <img src={product.image} width="200" />
      <h2>{product.name}</h2>
      <p>₹{product.price}</p>

      <select onChange={(e) => setSize(e.target.value)}>
        <option value="">Select Size</option>
        {product.size.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>

      <button onClick={() => addToCart(product, size)}>Add to Cart</button>
    </div>
  );
}