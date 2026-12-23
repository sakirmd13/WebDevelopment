// ======================================================
// useState vs useRef
// ======================================================

// useState:
// - React component mein data store karta hai.
// - State update hone par component re-render hota hai.
// - UI ko updated data dikhane ke liye use hota hai.
// - Value update karne ke liye setter function use hota hai.

// Syntax:
// const [count, setCount] = useState(0);

// Update:
// setCount(count + 1);


// useRef:
// - React component mein mutable value store karta hai.
// - Value .current property mein store hoti hai.
// - Value change hone par component re-render nahi hota.
// - DOM element access karne ke liye bhi use hota hai.

// Syntax:
// const countRef = useRef(0);

// Update:
// countRef.current = countRef.current + 1;


// ======================================================
// KAB KYA USE KAREN?
// ======================================================

// Agar value change hone par UI update karna hai:
// USE useState

// Agar value store karni hai lekin UI update nahi karna:
// USE useRef

// Agar input ko programmatically focus karna hai:
// USE useRef

// Agar counter screen par dikhana hai:
// USE useState


// FINAL RULE:

// useState = Data + UI Update
// useRef   = Data/DOM Reference + No Re-render