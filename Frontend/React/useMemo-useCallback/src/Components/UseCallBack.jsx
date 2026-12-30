
import { useCallback, useState } from "react";

const UseCallBack = () => {

  // Count state
  const [count, setCount] = useState(0);

  // Other state sirf component re-render test karne ke liye.
  const [other, setOther] = useState(0);

  console.log("Component Re-render");

  /*
    WITHOUT useCallback:

    Har render par new function create hota hai.
  */
  const normalFunction = () => {
    console.log("Normal Function Called");
  };

  /*
    WITH useCallback:

    useCallback function reference ko cache karta hai.

    First render:
    Function create hoga.

    Next render:
    Same function reference milega.

    [] ka matlab function ki dependency nahi hai.
  */
  const memoizedFunction = useCallback(() => {
    console.log("Memoized Function Called");
  }, []);

  /*
    useCallback with dependency:

    Jab count change hoga tab new function reference
    create hoga.

    Count same rahega toh previous reference
    maintain rahega.
  */
  const countFunction = useCallback(() => {
    console.log("Current Count:", count);
  }, [count]);

  return (
    <div>
      <h1>useCallback Hook</h1>

      <h2>Count: {count}</h2>

      {/* Count increase */}
      <button onClick={() => setCount((p) => p + 1)}>
        Increase Count
      </button>

      <br />
      <br />

      {/* Other state update */}
      <button onClick={() => setOther((p) => p + 1)}>
        Update Other State
      </button>

      <p>Other: {other}</p>

      <hr />

      {/* Normal function execute */}
      <button onClick={normalFunction}>
        Normal Function
      </button>

      {/* useCallback function execute */}
      <button onClick={memoizedFunction}>
        Memoized Function
      </button>

      {/* Dependency wala function execute */}
      <button onClick={countFunction}>
        Count Function
      </button>

    </div>
  );
};

export default UseCallBack;
