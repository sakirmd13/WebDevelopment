import { useState } from "react";
function Product({ name }) {
  const [quantity, setQuantity] = useState(0);
  return (
    <div>
      <h1>{name}</h1>
      <p>{quantity}</p>
      <button onClick={() => setQuantity((prev) => prev + 1)}>
        Count
      </button>
    </div>
  );
}
const ProductsTest = () => {
  const [products, setProducts] = useState([
    { id: 1, name: "Mouse" },
    { id: 2, name: "KeyBoard" },
    { id: 3, name: "Monitor" },
  ]);
  function removeFirstProduct() {
    setProducts((prev) => prev.slice(1));
  }
  return (
    <div>
      <ul>
        {products.map(({ id, name }, i) => {
          return <Product name={name} key={id} />;
        })}
      </ul>
      <button onClick={removeFirstProduct}>Remove First Item</button>
    </div>
  );
};

export default ProductsTest;
