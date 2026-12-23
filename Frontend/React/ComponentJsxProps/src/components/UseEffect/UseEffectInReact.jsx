
import React, { useEffect, useState } from "react";

const UseEffectInReact = () => {
  const [name, setName] = useState("");
  const [product, setProduct] = useState([]);
  const [count, setCount] = useState(0);

  // ==================================================
  // 1. useEffect WITHOUT DEPENDENCY ARRAY
  // ==================================================

  /*
    useEffect(() => {
      console.log("Effect executed");
    });

    KYA HOGA?

    - First render ke baad execute hoga.
    - Har re-render ke baad execute hoga.
    - State ya props change hone par re-render hota hai.

    Isliye bina dependency array ke effect har render ke baad
    execute hota hai.
  */

  // ==================================================
  // 2. useEffect WITH EMPTY DEPENDENCY ARRAY
  // ==================================================

  /*
    useEffect(() => {
      console.log("First mount effect");
    }, []);

    KYA HOGA?

    - Component mount hone ke baad effect execute hoga.
    - Normal production lifecycle mein dobara nahi chalega
      jab tak component unmount hokar remount na ho.

    Common use:
    Initial API fetching.
  */

  // ==================================================
  // 3. useEffect WITH DEPENDENCY ARRAY
  // ==================================================

  useEffect(() => {
    console.log("Name changed:", name);

    // Name change hone par ye effect execute hoga.

    return () => {
      console.log("Previous name effect cleanup");
    };

  }, [name]);

  /*
    KYA HOGA?

    - First mount ke baad effect execute hoga.
    - Name change hone par previous cleanup chalega.
    - Uske baad new effect execute hoga.

    Example:
    name = ""
    name = "S"
    name = "Sa"
    name = "Sak"

    Har alag state value par effect execute hoga.
  */

  // ==================================================
  // 4. API FETCHING USING useEffect
  // ==================================================

  useEffect(() => {
    let ignore = false;

    async function getProduct() {
      try {
        const response = await fetch(
          "https://dummyjson.com/products?limit=0"
        );

        const data = await response.json();

        // Cleanup ke baad purana response ignore karenge.
        if (!ignore) {
          setProduct(data.products);
          setCount(data.total);
        }
      } catch (error) {
        if (!ignore) {
          console.log("API Error:", error);
        }
      }
    }

    getProduct();

    return () => {
      ignore = true;
    };

  }, []); // API sirf initial mount par fetch karni hai.

  // ==================================================
  // 5. UI
  // ==================================================

  return (
    <div>
      <h1>useEffect in React</h1>

      <h2>Total Products: {count}</h2>

      <h3>Dependency Array Example</h3>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />

      <p>Your Name: {name}</p>

      <button onClick={() => setCount((prev) => prev + 1)}>
        Increase Count
      </button>

      <h2>Products</h2>

      <ul>
        {product.map((p) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default UseEffectInReact;
