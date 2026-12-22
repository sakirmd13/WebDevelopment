import React from "react";

/*
==========================================================
TOPIC: REACT LISTS AND KEYS
SUBTOPIC: UNDERSTANDING KEYS IN REACT

React mein jab humein multiple elements render karne hote hain,
tab hum aksar JavaScript ke map() method ka use karte hain.

React ko har list item ki unique identity batane ke liye
key prop ka use kiya jata hai.
==========================================================
*/

const Key = () => {
  // Students ek JavaScript array hai.
  // Is array ke andar 5 students ke names store hain.
  const students = ["Sakir", "Wasid", "Raquib", "Zoya", "Adil"];

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 text-slate-800">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <header className="text-center pb-2">
          <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-indigo-700 uppercase bg-indigo-100 rounded-full mb-2">
            React Study Notes
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900">
            React Lists &amp; Keys
          </h1>
        </header>

        {/* ==================================================
        SECTION 1: WHAT IS KEY IN REACT?
        ================================================== */}
        <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-indigo-600 mb-2">
            1. What is Key in React?
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Key is a special attribute in React that helps identify each element
            in a list uniquely.
          </p>

          <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
              Rendered Student List Example:
            </p>
            <ul className="flex flex-wrap gap-2">
              {students.map((student) => (
                <li
                  key={student}
                  className="px-3 py-1.5 bg-indigo-50 text-indigo-700 font-medium text-sm rounded-lg border border-indigo-200"
                >
                  {student}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ==================================================
        SECTION 2: WHY DO WE USE KEYS?
        ================================================== */}
        <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-indigo-600 mb-3">
            2. Why do we use Keys?
          </h2>
          <ul className="space-y-2 text-slate-700 list-disc list-inside">
            <li>To identify each list item uniquely.</li>
            <li>To detect which items are added.</li>
            <li>To detect which items are removed.</li>
            <li>To detect which items are updated or moved.</li>
            <li>To help React update the UI efficiently.</li>
          </ul>
        </section>

        {/* ==================================================
        SECTION 3: WHAT HAPPENS WITHOUT KEYS?
        ================================================== */}
        <section className="bg-white rounded-xl shadow-sm border border-amber-200 p-6">
          <h2 className="text-xl font-bold text-amber-600 mb-3">
            3. What happens without Keys?
          </h2>
          <ul className="space-y-2 text-slate-700 list-disc list-inside">
            <li>React warning show karta hai (development mode).</li>
            <li>List items ki identity track karna difficult hota hai.</li>
            <li>Component state incorrect item se associate ho sakti hai.</li>
            <li>List update ke waqt unexpected behaviour ho sakta hai.</li>
          </ul>
        </section>

        {/* ==================================================
        SECTION 4: RULES OF KEYS IN REACT
        ================================================== */}
        <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-indigo-600 mb-3">
            4. Rules of Keys in React
          </h2>
          <ul className="space-y-2.5 text-slate-700 list-disc list-inside">
            <li>Keys must be unique among sibling elements.</li>
            <li>Keys must be stable across renders.</li>
            <li>
              Never use random values like{" "}
              <code className="px-1.5 py-0.5 bg-slate-100 text-pink-600 rounded text-sm font-mono">
                Math.random()
              </code>{" "}
              as keys.
            </li>
            <li>
              Avoid array index as key when list items can change, reorder,
              insert or delete.
            </li>
            <li>
              Key is a special React prop and is not available inside child
              component through{" "}
              <code className="px-1.5 py-0.5 bg-slate-100 text-pink-600 rounded text-sm font-mono">
                props.key
              </code>
              .
            </li>
          </ul>
        </section>

        {/* ==================================================
        SECTION 5: WRONG VS RIGHT EXAMPLE
        ================================================== */}
        <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-indigo-600 mb-4">
            5. Wrong vs Right
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-red-50 border border-red-200">
              <p className="font-bold text-red-700 mb-1">❌ Wrong</p>
              <p className="text-sm text-red-600 mb-2">Random key</p>
              <code className="block text-xs bg-white/80 text-red-800 p-2 rounded border border-red-200 font-mono">
                {"<li key={Math.random()}>{student}</li>"}
              </code>
            </div>

            <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
              <p className="font-bold text-emerald-700 mb-1">✅ Right</p>
              <p className="text-sm text-emerald-600 mb-2">Stable unique ID</p>
              <code className="block text-xs bg-white/80 text-emerald-800 p-2 rounded border border-emerald-200 font-mono">
                {"<li key={student}>{student}</li>"}
              </code>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Key;
