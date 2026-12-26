import React from "react";

// Step 3: GrandChild Component
// Yahi component userName ko actually use kar raha hai
function GrandChild({ userName }) {
  return (
    <div className="bg-emerald-600 text-white p-4 mt-3 rounded-lg border-2 border-emerald-300 shadow-md">
      <h1 className="text-lg font-bold tracking-wide">GrandChild: {userName}</h1>
    </div>
  );
}

// Step 2: Child Component
// Parent se userName receive kar raha hai
// Lekin khud use nahi kar raha, sirf aage bhej raha hai
function Child({ userName }) {
  return (
    <div className="bg-amber-800 text-amber-50 p-4 mt-3 rounded-lg border-2 border-amber-600 shadow-md">
      <h1 className="text-lg font-semibold">Child</h1>
      {/* userName ko GrandChild mein pass kar rahe hain */}
      <GrandChild userName={userName} />
    </div>
  );
}

// Step 1: Parent Component
// Main component se userName receive kar raha hai
// Aur Child ko forward kar raha hai
function Parent({ userName }) {
  return (
    <div className="bg-amber-700 text-amber-50 p-4 mt-3 rounded-lg border-2 border-amber-500 shadow-md">
      <h1 className="text-lg font-semibold">Parent</h1>
      {/* userName ko Child mein pass kar rahe hain */}
      <Child userName={userName} />
    </div>
  );
}

// Main Component
const Propdriling = () => {
  // Data ka original source
  let userName = "Sakir";

  return (
    <>
      <div className="max-w-4xl mx-auto my-6 bg-white text-gray-800 p-8 rounded-2xl shadow-lg border border-gray-200 space-y-6">
        <h1 className="text-3xl font-extrabold text-gray-900 border-b border-gray-200 pb-4">
          What is Prop Drilling in React?
        </h1>

        <p className="text-base leading-relaxed bg-blue-50 text-gray-800 p-4 rounded-xl border-l-4 border-blue-600">
          <strong className="text-blue-900">Definition:</strong> Prop Drilling is a process in React where data is passed from a parent component to a deeply nested child component through multiple intermediate components using props, even when those intermediate components do not need that data.
        </p>

        <div className="bg-gray-50 p-5 rounded-xl border border-gray-100 space-y-2">
          <h2 className="text-xl font-bold text-gray-900">1. Why do we use Prop Drilling?</h2>
          <p className="text-gray-700 leading-relaxed">
            Prop Drilling allows data to travel from a parent component to its child components. It is useful when deeply nested components need data from an upper-level component.
          </p>
        </div>

        <div className="bg-gray-50 p-5 rounded-xl border border-gray-100 space-y-2">
          <h2 className="text-xl font-bold text-gray-900">2. How does Prop Drilling work?</h2>
          <p className="text-gray-700 leading-relaxed">
            Data is created in the Main component and passed to Parent, then Child, and finally GrandChild through props. Each intermediate component receives the data and forwards it to the next component.
          </p>
          <p className="font-mono font-semibold text-blue-700 bg-blue-100/70 px-4 py-2 rounded-lg inline-block mt-2">
            Main → Parent → Child → GrandChild
          </p>
        </div>

        <div className="bg-red-50/50 p-5 rounded-xl border border-red-100 space-y-2">
          <h2 className="text-xl font-bold text-gray-900">
            3. Why is Prop Drilling a problem?
          </h2>
          <ul className="list-disc pl-6 space-y-1.5 text-gray-700">
            <li>Unnecessary props passing.</li>
            <li>Increases code complexity.</li>
            <li>Makes code difficult to maintain.</li>
            <li>Intermediate components receive data they do not need.</li>
            <li>
              Changes in component structure may require updating multiple components.
            </li>
          </ul>
        </div>

        <div className="bg-gray-50 p-5 rounded-xl border border-gray-100 space-y-2">
          <h2 className="text-xl font-bold text-gray-900">
            4. When should we use Prop Drilling?
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Prop Drilling is acceptable when data passes through only a few component levels and the component structure is simple. Normal props are often the easiest solution for small applications.
          </p>
        </div>

        <div className="bg-gray-50 p-5 rounded-xl border border-gray-100 space-y-2">
          <h2 className="text-xl font-bold text-gray-900">
            5. When should we avoid Prop Drilling?
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We should consider avoiding Prop Drilling when data needs to pass through many intermediate components that do not use that data themselves.
          </p>
        </div>

        <div className="bg-indigo-50/50 p-5 rounded-xl border border-indigo-100 space-y-2">
          <h2 className="text-xl font-bold text-gray-900">
            6. How can we avoid Prop Drilling?
          </h2>
          <ul className="list-disc pl-6 space-y-1.5 text-gray-700 font-medium">
            <li>React Context API</li>
            <li>Redux Toolkit</li>
            <li>Zustand</li>
          </ul>
          <p className="text-gray-700 leading-relaxed pt-1">
            These solutions help share data between components without manually forwarding props through every intermediate component.
          </p>
        </div>

        <div className="bg-emerald-50/50 p-5 rounded-xl border border-emerald-100 space-y-2">
          <h2 className="text-xl font-bold text-gray-900">7. Advantages of Prop Drilling</h2>
          <ul className="list-disc pl-6 space-y-1.5 text-gray-700">
            <li>Simple to understand for beginners.</li>
            <li>Explicit data flow between components.</li>
            <li>No additional library is required.</li>
            <li>Useful for small component hierarchies.</li>
          </ul>
        </div>

        <div className="bg-slate-100 p-5 rounded-xl border border-slate-200 space-y-2">
          <h2 className="text-xl font-bold text-gray-900">8. Conclusion</h2>
          <p className="text-gray-700 leading-relaxed">
            Prop Drilling is not a React error. It is a normal way of passing data through props. However, excessive Prop Drilling can make an application difficult to maintain. We can use Context API or state management libraries when shared data needs to be accessed by deeply nested components.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto mb-10 bg-amber-500 text-white p-5 rounded-2xl border-2 border-amber-400 shadow-lg">
        <h1 className="text-xl font-bold">Main</h1>
        {/* Main se Parent ko userName pass kar rahe hain */}
        <Parent userName={userName} />
      </div>
    </>
  );
};

export default Propdriling;
