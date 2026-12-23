
import React, { useEffect, useState } from "react";

const SideEffectInReact = () => {
  const [count, setCount] = useState(0);
  const [product, setProduct] = useState([]);

  // ==================================================
  // 1. WRONG APPROACH: API CALL DIRECTLY INSIDE COMPONENT
  // ==================================================

  /*
    fetch("https://dummyjson.com/products?limit=0")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);

        setCount(data.total);
        setProduct(data.products);
      });

    PROBLEM KYA HAI?

    Step 1: Component render hoga.
    Step 2: fetch() API call karega.
    Step 3: API response aayega.
    Step 4: setCount() state update karega.
    Step 5: React component ko dobara render karega.
    Step 6: Render hote hi fetch() dobara chalega.
    Step 7: State dobara update hogi.

    Result: Infinite API calls aur unnecessary rendering!

    IMPORTANT:
    State update hone par React component ko dobara render karta hai.
    Component ke andar likha normal code bhi dobara execute hota hai.
  */

  // ==================================================
  // 2. RIGHT APPROACH: API CALL INSIDE useEffect
  // ==================================================

  useEffect(() => {
    async function getProducts() {
      try {
        const response = await fetch(
          "https://dummyjson.com/products?limit=0"
        );

        const data = await response.json();

        console.log(data);

        setCount(data.total);
        setProduct(data.products);
      } catch (error) {
        console.log("API Error:", error);
      }
    }

    getProducts();

  }, []); // Empty dependency array = first mount par run

  // ==================================================
  // 3. UI
  // ==================================================

  return (
    <div>
      <h1>Side Effect in React</h1>

      <h2>Total Products: {count}</h2>

      <button onClick={() => setCount((prev) => prev + 1)}>
        Increase Count
      </button>

      <h2>Product List</h2>

      <ul>
        {product.map((p) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default SideEffectInReact;
