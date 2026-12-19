// React 17+ ke naye JSX transform mein React import zaroori nahi hota,
// lekin file mein imported React ka value is component mein use nahi ho raha.
import React from 'react'

// props ek object hai jisme parent component se bheja gaya data hota hai.
// children props ki special property hai.
// Isme Child component ke opening aur closing tag ke beech ka content milta hai.

const Child = ({ children }) => {
  return (
    <div>
      <h2>Child Component</h2>

      {/* Parent component se receive hua JSX content render hoga */}
      {children}
    </div>
  );
};

export default Child;
