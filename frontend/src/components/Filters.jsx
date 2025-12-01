export default function Filters({ setCategory }) {
  return (
    <select onChange={(e) => setCategory(e.target.value)}>
      <option value="">All</option>
      <option value="tshirt">T-Shirts</option>
      <option value="hoodie">Hoodies</option>
      <option value="jeans">Jeans</option>
      <option value="dress">Dresses</option>
      <option value="jacket">Jackets</option>
    </select>
  );
}