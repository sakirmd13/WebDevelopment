
import { useMemo, useState } from "react";

import ChildwithMemo from "./ChildwithMemo";
import ChildwithoutMemo from "./ChildwithoutMemo";

// Heavy calculation function
function calculateTotalSum() {
  let sum = 0;

  // 0 se 99999 tak numbers add honge.
  for (let i = 0; i < 100000; i++) {
    sum += i;
  }

  return sum;
}

const WithUseMemo = () => {

  // State create ki, initial value 0 hai.
  const [count, setCount] = useState(0);

  // Second state sirf Parent re-render test karne ke liye.
  const [other, setOther] = useState(0);

  /*
    useMemo:

    Heavy calculation ka result cache karega.

    First render par calculation execute hogi.
    Next renders par cached result milega.

    Empty dependency [] ka matlab:
    Count ya other change hone par bhi calculation
    dobara execute nahi hogi.
  */
  const value = useMemo(() => {
    console.log("Calculation Executed");
    return calculateTotalSum();
  }, []);

  /*
    Object Reference:

    useMemo ke bina har Parent render par
    ek naya object create hota hai.

    useMemo ke saath object ka reference tabhi
    change hoga jab count change hoga.
  */
  const obj = useMemo(() => {
    return {
      count
    };
  }, [count]);

  console.log("Parent Component Re-render");

  return (
    <div>
      <h1>Parent Component</h1>

      {/* Count display */}
      <p>Count: {count}</p>

      {/* Count increase karne ka button */}
      <button onClick={() => setCount((p) => p + 1)}>
        Increase Count
      </button>

      <br />
      <br />

      {/* Other state change karne ka button */}
      <button onClick={() => setOther((p) => p + 1)}>
        Update Other State
      </button>

      <p>Other State: {other}</p>

      {/* useMemo se calculated cached result */}
      <p>Total Sum: {value}</p>

      <hr />

      {/* React.memo wala Child, koi props pass nahi ho rahe */}
      <ChildwithMemo />

      {/* Object se count prop pass kar rahe hain */}
      <ChildwithoutMemo {...obj} />

    </div>
  );
};

export default WithUseMemo;
