import React from "react";

// =====================================================
// VIRTUAL DOM AND REACT ELEMENT
// =====================================================

const ReactElement = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 text-slate-800">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Page Header */}
        <header className="text-center border-b border-slate-200 pb-6">
          <span className="inline-block bg-sky-100 text-sky-700 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
            React Core Concepts
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Virtual DOM, Reconciliation &amp; Render Lifecycle
          </h1>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            Complete Hinglish notes with definitions, real-life analogies, and examples.
          </p>
        </header>

        {/* 1. VIRTUAL DOM */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold text-sm">
              1
            </span>
            <h1 className="text-2xl font-bold text-slate-900">Virtual DOM</h1>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-indigo-700">Definition</h2>
            <p className="leading-relaxed text-slate-700">
              Virtual DOM ek lightweight JavaScript representation hai jo React UI ko represent karta hai.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-indigo-700">Simple Explanation</h2>
            <p className="leading-relaxed text-slate-700">
              Maan lo tumhare paas ek school ki building hai. Building mein bahut saare rooms hain. Agar ek room mein change karna hai, toh poori building dobara banane ki zaroorat nahi hai.
            </p>
            <p className="leading-relaxed text-slate-700">
              React bhi UI mein changes calculate karta hai aur required changes hi actual DOM mein apply karta hai.
            </p>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-lg space-y-1">
            <h2 className="text-base font-semibold text-amber-900">Real-Life Example</h2>
            <p className="text-sm text-amber-800 leading-relaxed">
              Jaise kisi document ki ek copy computer mein rakhi ho. Original document mein change karne se pehle tum copy ke through changes ko samajh sakte ho.
            </p>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2">
            <h2 className="text-base font-semibold text-slate-900">Important Points</h2>
            <div className="space-y-1.5 text-sm text-slate-700">
              <p>1. Virtual DOM browser ka actual DOM nahi hai.</p>
              <p>2. Ye JavaScript-based UI representation hai.</p>
              <p>3. React changes calculate karne ke liye apni internal representation use karta hai.</p>
              <p>4. Har state update par poora Real DOM replace nahi hota.</p>
            </div>
          </div>
        </section>

        {/* 2. REACT ELEMENT */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-sky-600 text-white font-bold text-sm">
              2
            </span>
            <h1 className="text-2xl font-bold text-slate-900">React Element</h1>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-sky-700">Definition</h2>
            <p className="leading-relaxed text-slate-700">
              React Element ek JavaScript object hota hai jo describe karta hai ki UI mein kya dikhna chahiye.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-sky-700">Simple Explanation</h2>
            <p className="leading-relaxed text-slate-700">
              Maan lo tum ek painter ho aur tumhare paas ek drawing ka design hai. Design batata hai ki final picture kaisi dikhni chahiye.
            </p>
            <p className="leading-relaxed text-slate-700">
              React Element bhi React ko batata hai ki screen par kaunsa element, text aur attributes hone chahiye.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-sky-700">Example</h2>
            <p className="text-slate-700">
              <code className="bg-slate-100 text-pink-600 px-1.5 py-0.5 rounded text-sm font-mono">
                React.createElement
              </code>{" "}
              ya JSX se React Elements create kiye ja sakte hain.
            </p>
            <div className="bg-slate-900 text-slate-100 p-4 rounded-xl font-mono text-sm space-y-1">
              <p className="text-emerald-400 font-semibold">Hello Sakir</p>
              <p className="text-slate-300">Ye JSX se describe kiya gaya UI hai.</p>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2">
            <h2 className="text-base font-semibold text-slate-900">Important Points</h2>
            <div className="space-y-1.5 text-sm text-slate-700">
              <p>1. React Element ek JavaScript object hai.</p>
              <p>2. Ye immutable hota hai.</p>
              <p>3. Ye UI ko describe karta hai.</p>
              <p>4. React Elements aur browser DOM nodes alag cheezein hain.</p>
            </div>
          </div>
        </section>

        {/* 3. REAL DOM */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-600 text-white font-bold text-sm">
              3
            </span>
            <h1 className="text-2xl font-bold text-slate-900">Real DOM</h1>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-emerald-700">Definition</h2>
            <p className="leading-relaxed text-slate-700">
              DOM ka full form Document Object Model hai. Ye browser dwara HTML document ka banaya gaya tree-like structure hota hai.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-emerald-700">Simple Explanation</h2>
            <p className="leading-relaxed text-slate-700">
              Jab browser HTML ko read karta hai, toh uske elements ko objects aur nodes ke form mein represent karta hai. Isi structure ko DOM kehte hain.
            </p>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-lg space-y-1">
            <h2 className="text-base font-semibold text-amber-900">Real-Life Example</h2>
            <p className="text-sm text-amber-800 leading-relaxed">
              Maan lo ek family tree hai. Sabse upar grandfather, unke neeche parents aur unke neeche children hain. DOM bhi isi tarah parent-child relationship follow karta hai.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-emerald-700">Example</h2>
            <div
              id="react-element"
              className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-emerald-950"
            >
              <h2 className="text-lg font-bold">Hi</h2>
              <h3 className="text-base font-medium text-emerald-800">Hello</h3>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2">
            <h2 className="text-base font-semibold text-slate-900">Important Points</h2>
            <div className="space-y-1.5 text-sm text-slate-700">
              <p>1. DOM browser ka actual document structure hai.</p>
              <p>2. HTML elements DOM nodes bante hain.</p>
              <p>3. JavaScript DOM ko access aur update kar sakti hai.</p>
              <p>4. React browser DOM ke saath interact karta hai.</p>
            </div>
          </div>
        </section>

        {/* 4. RECONCILIATION */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-violet-600 text-white font-bold text-sm">
              4
            </span>
            <h1 className="text-2xl font-bold text-slate-900">Reconciliation</h1>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-violet-700">Definition</h2>
            <p className="leading-relaxed text-slate-700">
              Reconciliation React ka process hai jisme React previous UI representation aur new UI representation ko compare karke required changes determine karta hai.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-violet-700">Simple Explanation</h2>
            <p className="leading-relaxed text-slate-700">
              Maan lo tumhari notebook mein pehle age 20 likhi thi. Ab tumne age 21 kar di.
            </p>
            <p className="leading-relaxed text-slate-700">
              Tumhe poori notebook dobara likhne ki zaroorat nahi. Sirf age wali jagah change karni hai.
            </p>
            <p className="leading-relaxed text-slate-700">
              React bhi previous aur new UI ko compare karke necessary updates determine karta hai.
            </p>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-lg space-y-1">
            <h2 className="text-base font-semibold text-amber-900">Real-Life Example</h2>
            <p className="text-sm text-amber-800 leading-relaxed">
              Ek school ki student list mein 40 students hain. Ek student ka naam change hua. Tum poori list dobara banane ke bajaye sirf us student ka naam update karoge.
            </p>
          </div>

          <div className="bg-violet-50 border border-violet-100 rounded-xl p-4 space-y-2">
            <h2 className="text-base font-semibold text-violet-900">
              Reconciliation kab hota hai?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-violet-800">
              <p className="bg-white px-3 py-2 rounded-lg border border-violet-100">
                1. Initial Render ke time.
              </p>
              <p className="bg-white px-3 py-2 rounded-lg border border-violet-100">
                2. State update hone par.
              </p>
              <p className="bg-white px-3 py-2 rounded-lg border border-violet-100">
                3. Parent component re-render hone par.
              </p>
              <p className="bg-white px-3 py-2 rounded-lg border border-violet-100">
                4. Context update hone par.
              </p>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2">
            <h2 className="text-base font-semibold text-slate-900">Important Points</h2>
            <div className="space-y-1.5 text-sm text-slate-700">
              <p>1. Reconciliation UI updates determine karta hai.</p>
              <p>2. Ismein element types aur keys important hote hain.</p>
              <p>3. Reconciliation aur DOM update ek hi cheez nahi hain.</p>
            </div>
          </div>
        </section>

        {/* 5. RENDER PHASE */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-amber-600 text-white font-bold text-sm">
              5
            </span>
            <h1 className="text-2xl font-bold text-slate-900">Render Phase</h1>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-amber-700">Definition</h2>
            <p className="leading-relaxed text-slate-700">
              Render Phase mein React components ko call karke next UI calculate karta hai aur required changes determine karne ke liye work karta hai.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-amber-700">Simple Explanation</h2>
            <p className="leading-relaxed text-slate-700">
              Maan lo tum ek ghar banana chahte ho. Sabse pehle architect ghar ka design banata hai. Abhi ghar physically nahi bana hai.
            </p>
            <p className="leading-relaxed text-slate-700">
              Isi tarah Render Phase mein React decide karta hai ki updated UI kaisa dikhna chahiye.
            </p>
          </div>

          {/* Initial Render Sub-card */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
            <h2 className="text-lg font-bold text-slate-900">Initial Render</h2>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-amber-700">
                Definition
              </h3>
              <p className="text-slate-700 text-sm mt-1">
                Jab React kisi component ko pehli baar screen par dikhane ke liye render karta hai, use Initial Render kehte hain.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-amber-700">
                Simple Explanation
              </h3>
              <p className="text-slate-700 text-sm mt-1">
                Maan lo tumne ek naya React project banaya aur App component pehli baar browser mein display hua. Ye Initial Render hai.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-3">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">
                Example
              </h3>
              <p className="font-semibold text-slate-900">Hello Sakir</p>
              <p className="text-sm text-slate-600">Welcome to React Learning.</p>
            </div>
          </div>

          {/* Re-render Sub-card */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Re-render</h2>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-amber-700">
                Definition
              </h3>
              <p className="text-slate-700 text-sm mt-1">
                Jab React kisi component ko dobara render karta hai taaki updated UI calculate kar sake, use Re-render kehte hain.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-amber-700">
                Simple Explanation
              </h3>
              <p className="text-slate-700 text-sm mt-1">
                Maan lo screen par counter ki value 0 hai. Tumne button click kiya aur value 1 ho gayi. React component ko dobara render karta hai.
              </p>
            </div>

            <div className="space-y-3 pt-1">
              <h3 className="text-base font-semibold text-slate-900">
                Re-render hone ke reasons
              </h3>

              <div className="bg-white p-4 rounded-lg border border-slate-200 space-y-1">
                <h4 className="font-semibold text-amber-800">1. State Update</h4>
                <p className="text-sm text-slate-700">
                  Jab component ki state update hoti hai, React us component ko dobara render kar sakta hai.
                </p>
                <p className="text-xs text-slate-500 font-medium">
                  Example: Counter ki value 0 se 1 ho jana.
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg border border-slate-200 space-y-1">
                <h4 className="font-semibold text-amber-800">2. Parent Component Re-render</h4>
                <p className="text-sm text-slate-700">
                  Jab parent component re-render hota hai, uske child components bhi generally render hote hain. Memoization jaise optimizations is behavior ko affect kar sakte hain.
                </p>
                <p className="text-xs text-slate-500 font-medium">
                  Example: Parent component update hua aur uske andar Child component bhi render hua.
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg border border-slate-200 space-y-1">
                <h4 className="font-semibold text-amber-800">3. Context Update</h4>
                <p className="text-sm text-slate-700">
                  Jab kisi component dwara use kiye ja rahe Context ki value change hoti hai, toh wo component re-render ho sakta hai.
                </p>
                <p className="text-xs text-slate-500 font-medium">
                  Example: Context se milne wali theme Light se Dark ho jana.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2">
            <h2 className="text-base font-semibold text-slate-900">Important Points</h2>
            <div className="space-y-1.5 text-sm text-slate-700">
              <p>1. Render Phase mein React UI calculate karta hai.</p>
              <p>2. Render ka matlab DOM update hona nahi hai.</p>
              <p>3. Render Phase ka work repeat ya abandon bhi ho sakta hai.</p>
              <p>4. Render Phase mein side effects directly perform nahi karne chahiye.</p>
            </div>
          </div>
        </section>

        {/* 6. DIFFING ALGORITHM */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-rose-600 text-white font-bold text-sm">
              6
            </span>
            <h1 className="text-2xl font-bold text-slate-900">Diffing Algorithm</h1>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-rose-700">Definition</h2>
            <p className="leading-relaxed text-slate-700">
              Diffing Algorithm React ke reconciliation process ka hissa hai jo previous aur next element trees ke beech differences identify karne mein help karta hai.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-rose-700">Simple Explanation</h2>
            <p className="leading-relaxed text-slate-700">
              Maan lo tumhare paas do photos hain. Pehli photo mein shirt red hai aur doosri photo mein shirt blue hai.
            </p>
            <p className="leading-relaxed text-slate-700">
              Tum dono photos ko compare karke identify karoge ki kya change hua hai.
            </p>
            <p className="leading-relaxed text-slate-700">
              React bhi previous aur next UI trees ko compare karke required updates determine karta hai.
            </p>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-lg space-y-1">
            <h2 className="text-base font-semibold text-amber-900">Real-Life Example</h2>
            <p className="text-sm text-amber-800 font-mono">Old UI: Name = Sakir</p>
            <p className="text-sm text-amber-800 font-mono">New UI: Name = Mohammad Sakir</p>
            <p className="text-sm text-amber-800 pt-1">
              React identify karta hai ki text change hua hai. Isliye required DOM update apply kiya ja sakta hai.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-rose-700">Important Rules</h2>

            <div className="bg-rose-50/60 border border-rose-100 rounded-xl p-4 space-y-1">
              <h3 className="font-semibold text-rose-900">1. Different Element Types</h3>
              <p className="text-sm text-slate-700">
                Agar same position par element ka type change ho jaye, jaise div se section, toh React purane subtree ko replace kar sakta hai.
              </p>
            </div>

            <div className="bg-rose-50/60 border border-rose-100 rounded-xl p-4 space-y-1">
              <h3 className="font-semibold text-rose-900">2. Same Element Types</h3>
              <p className="text-sm text-slate-700">
                Agar element type same hai, toh React uske changed attributes aur children ko update kar sakta hai.
              </p>
            </div>

            <div className="bg-rose-50/60 border border-rose-100 rounded-xl p-4 space-y-1">
              <h3 className="font-semibold text-rose-900">3. Keys in Lists</h3>
              <p className="text-sm text-slate-700">
                Jab hum list render karte hain, toh key React ko items ki identity samajhne mein help karti hai.
              </p>
              <p className="text-xs text-rose-800 font-medium">
                Example: Students ki list mein har student ka unique ID key ke roop mein use karna.
              </p>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2">
            <h2 className="text-base font-semibold text-slate-900">Important Points</h2>
            <div className="space-y-1.5 text-sm text-slate-700">
              <p>1. Diffing previous aur next UI ko compare karta hai.</p>
              <p>2. Keys list items ki identity maintain karne mein help karti hain.</p>
              <p>3. Index ko key banana har situation mein sahi nahi hota.</p>
            </div>
          </div>
        </section>

        {/* 7. COMMIT PHASE */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-teal-600 text-white font-bold text-sm">
              7
            </span>
            <h1 className="text-2xl font-bold text-slate-900">Commit Phase</h1>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-teal-700">Definition</h2>
            <p className="leading-relaxed text-slate-700">
              Commit Phase mein React render ke dauran calculate kiye gaye required changes ko host environment mein apply karta hai, jaise browser DOM.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-teal-700">Simple Explanation</h2>
            <p className="leading-relaxed text-slate-700">
              Maan lo architect ne ghar ka design ready kar diya. Ab workers us design ke according actual ghar banana start karte hain.
            </p>
            <p className="leading-relaxed text-slate-700">
              Isi tarah React Commit Phase mein browser DOM par required changes apply karta hai.
            </p>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-lg space-y-1">
            <h2 className="text-base font-semibold text-amber-900">Real-Life Example</h2>
            <p className="text-sm text-amber-800 leading-relaxed">
              Render Phase mein React ne calculate kiya ki counter ki value 0 se 1 karni hai.
            </p>
            <p className="text-sm text-amber-800 leading-relaxed">
              Commit Phase mein browser DOM mein counter ka displayed text update hota hai.
            </p>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2">
            <h2 className="text-base font-semibold text-slate-900">Important Points</h2>
            <div className="space-y-1.5 text-sm text-slate-700">
              <p>1. Required DOM changes yahan apply hote hain.</p>
              <p>2. DOM update ke baad browser screen ko paint kar sakta hai.</p>
              <p>3. useLayoutEffect DOM mutations ke baad aur browser paint se pehle run hota hai.</p>
              <p>4. useEffect generally browser paint ke baad run hota hai, lekin timing interaction aur scheduling ke hisaab se vary kar sakti hai.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ReactElement;
