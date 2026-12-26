import React, { use, useContext } from "react";

// ContextApi.jsx se Context import kar rahe hain
import { UserContex } from "./ContextApi";

// GrandChild Component
function GrandChild() {
  // useContext ke through Provider se data receive kar rahe hain
  // UserContex wahi Context object hai jo ContextApi.jsx mein create hua
//   const value = useContext(UserContex);

//  react 19 ke baad se hun useContext ki jagh use karte hai 
  const value = use(UserContex)

  return (
    <div className="bg-emerald-600 text-white p-4 mt-3 rounded-lg border-2 border-emerald-300 shadow-md">
      {/* Context se mili value screen par display kar rahe hain */}
      <h1 className="text-lg font-bold tracking-wide">GrandChild: {value}</h1>
    </div>
  );
}

// Child Component
function Child() {
  return (
    <div className="bg-amber-800 text-amber-50 p-4 mt-3 rounded-lg border-2 border-amber-600 shadow-md">
      <h1 className="text-lg font-semibold">Child</h1>

      {/* GrandChild ko render kar rahe hain */}
      {/* Yahan userName props pass karne ki zarurat nahi hai */}
      <GrandChild />
    </div>
  );
}

// Parent Component
function Parent() {
  return (
    <div className="bg-amber-700 text-amber-50 p-4 mt-3 rounded-lg border-2 border-amber-500 shadow-md">
      <h1 className="text-lg font-semibold">Parent</h1>

      {/* Child ko render kar rahe hain */}
      {/* Yahan bhi koi props forward nahi kar rahe */}
      <Child />
    </div>
  );
}

// Main Context Component
const Context = () => {
  return (
    <>
      <div className="max-w-4xl mx-auto my-6 bg-white text-gray-800 p-8 rounded-2xl shadow-lg border border-gray-200 space-y-6">
        <h1 className="text-3xl font-extrabold text-gray-900 border-b border-gray-200 pb-4">
          Context API
        </h1>

        <p className="text-base leading-relaxed bg-indigo-50 text-gray-800 p-5 rounded-xl border-l-4 border-indigo-600">
          React Context API is a built-in React feature that
          allows components to share data without manually
          passing props through every intermediate component.

          It helps avoid Prop Drilling and is useful for sharing
          common data such as user information, themes and
          language preferences.

          Context is useful when multiple deeply nested
          components need access to the same data.

          However, it is not necessary for every state.
          Normal props are often sufficient for simple
          parent-child communication.

          When Context value changes, its consuming components
          may re-render. Therefore, unnecessary Context updates
          should be avoided.
        </p>
      </div>

      <div className="max-w-4xl mx-auto mb-10 bg-amber-500 text-white p-5 rounded-2xl border-2 border-amber-400 shadow-lg">
        <h1 className="text-xl font-bold">Main</h1>

        {/* Parent component render kar rahe hain */}
        <Parent />
      </div>
    </>
  );
};

export default Context;
