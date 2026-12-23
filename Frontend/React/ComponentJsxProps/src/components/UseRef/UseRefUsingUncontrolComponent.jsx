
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
    <div>
      <div>
        <h1>UnControlled Component - Separate State</h1>

        <form onSubmit={handleSignup}>

          <label htmlFor="name1">Name:</label>

          <input
            type="text"
            id="name1"
            name="name"
            ref={reference}
          />

          <label htmlFor="email1">Email:</label>

          <input
            type="email"
            id="email1"
            name="email"
          />

          <label htmlFor="password1">Password:</label>

          <input
            type="password"
            id="password1"
            name="password"
          />

          <button type="submit">Submit</button>

        </form>
      </div>
    </div>
  );
};

export default UseRefUsingUncontrolComponent;

