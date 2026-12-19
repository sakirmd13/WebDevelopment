import { useState } from "react";
import ChildA from "./ChildA";
import ChildB from "./ChildB";

// Parent component: shared state ka owner
const Parent = () => {
  // State Parent component mein banayi gayi hai
  const [count, setCount] = useState(0);

  // Count ko 1 se increase karne wala function
  function increment() {
    setCount((prev) => prev + 1);
  }

  // Count ko 1 se decrease karne wala function
  function decrement() {
    setCount((prev) => prev - 1);
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        
        {/* Parent Header */}
        <div className="text-center border-b border-gray-100 pb-4 mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Parent Component</h1>
          <p className="text-sm text-gray-500 mt-1">
            Shared State Count:{" "}
            <span className="font-bold text-indigo-600 text-lg">{count}</span>
          </p>
        </div>

        {/* Child Components Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* ChildA ko count aur increment function bhej rahe hain */}
          <ChildA count={count} increment={increment} />

          {/* ChildB ko count aur decrement function bhej rahe hain */}
          <ChildB count={count} decrement={decrement} />
        </div>

      </div>
    </div>
  );
};

export default Parent;
