
import { useState } from "react";

// Ye function ek heavy calculation perform karta hai.
function calculateTotalSum() {
  let sum = 0;

  // 0 se 99999 tak numbers ko add karega.
  for (let i = 0; i < 100000; i++) {
    sum += i;
  }

  // Final sum return karega.
  return sum;
}

const WithOutUseMemo = () => {

  // count state create ki.
  // Initial value 0 hai.
  const [count, setCount] = useState(0);

  return (
    <div>
      {/* Current count display hoga */}
      <p>Value: {count}</p>

      {/* Click karne par count 1 se increase hoga */}
      <button onClick={() => setCount((p) => p + 1)}>
        Click me
      </button>

      {/* 
        PROBLEM:

        calculateTotalSum() har render par execute hoga.

        Jab component first time render hoga:
        1. Calculation execute hogi.
        2. Result screen par show hoga.

        Jab button click hoga:
        1. count update hoga.
        2. Component dobara render hoga.
        3. calculateTotalSum() dobara execute hogi.

        Count change hua hai, lekin calculation ka result
        change nahi hua. Phir bhi calculation repeat ho rahi hai.
      */}
      <p>{calculateTotalSum()}</p>
    </div>
  );
};

export default WithOutUseMemo;
