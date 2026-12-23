import { useEffect, useRef } from "react";

// Uncontrolled Component using useRef
const UseRefUsingUncontrolComponent = () => {
  // Input element ko access karne ke liye reference create kiya
  const reference = useRef(null);

  // Form submit hone par ye function chalega
  function handleSignup(e) {
    // Browser ka default form reload behavior rok diya
    e.preventDefault();

    // Form ke andar se saare named input fields ka data collect kiya
    const formData = new FormData(e.target);

    // FormData ko normal JavaScript object mein convert kiya
    console.log(Object.fromEntries(formData));

    // useRef ki help se Name input ki current value access ki
    console.log(reference.current.value);
  }

  // Component mount hone ke baad Name input par automatic focus lagaya
  useEffect(() => {
    // reference.current actual input element ko refer karta hai
    reference.current.focus();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
        <div className="mb-6 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-indigo-600 bg-indigo-50 rounded-full mb-2">
            useRef Hook
          </span>
          <h1 className="text-2xl font-bold text-slate-800">
            Uncontrolled Component
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            FormData aur DOM reference ka use
          </p>
        </div>

        <form onSubmit={handleSignup} className="space-y-5">
          <div>
            <label
              htmlFor="name1"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Name
            </label>
            <input
              type="text"
              id="name1"
              name="name"
              ref={reference}
              placeholder="Apna naam likhein"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
          </div>

          <div>
            <label
              htmlFor="email1"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Email
            </label>
            <input
              type="email"
              id="email1"
              name="email"
              placeholder="name@example.com"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
          </div>

          <div>
            <label
              htmlFor="password1"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Password
            </label>
            <input
              type="password"
              id="password1"
              name="password"
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white font-semibold py-2.5 px-4 rounded-lg shadow-sm transition duration-150 cursor-pointer"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default UseRefUsingUncontrolComponent;
