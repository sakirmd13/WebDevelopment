import React, { useEffect, useState } from "react";
function Timer() {
  useEffect(() => {
    // setInterval(()=>{
    //     console.log("Timer")
    // },100)
    //cleanup function kab kaam karta hai kaise kaam karta hai kaha kaam karta hai  our ye kab render hota hai kyu use karte hai
    // return () => {
    //   console.log("Timer clean up");
    // };

    let id=setInterval(()=>{
        console.log("Timer")
    },100)
    return () => {
      console.log("Timer clean up");
      clearInterval(id)
    };
  }, []);
  return (
    <div>
      <h2>Timmer</h2>
    </div>
  );
}
const UseEffectInReact = ({ title = "App Comonent" }) => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  const [product, setProduct] = useState([]);
  const [showTimer, setShowTimer] = useState(true);

  //   side effect
  fetch("https://dummyjson.com/products?limit=0")
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      setCount(data.total);
      // yaha per infinty call ja raha hai yesa kyu ho raha hai
      //   setProduct(data.products);
    });

  //useEffect hook
  // useEffect(callbackfunction,dependency arry)
  // useEffect case
  //useEffect(fun) afte every render
  //useEffect (fun,[]) once ,after the first render
  //useEffect (fun,[a,b,c....]) after first render & whenever a&b chenges
  //ish code ko interview level per explain karna
  useEffect(() => {
    // fetch("https://dummyjson.com/products?limit=0")
    //   .then((res) => res.json())
    //   .then((data) => {
    //     console.log(data);
    //     setCount(data.products);
    //   });

    async function getProduct() {
      let response = await fetch("https://dummyjson.com/products?limit=0");
      let data = await response.json();
      setCount(data.total);
      setProduct(data.products);
    }
    getProduct();

    //cleanup function kab kaam karta hai kaise kaam karta hai kaha kaam karta hai  our ye kab render hota hai
    return function () {
      console.log("clean up function");
    };
  }, [name]);
  return (
    <div>
      <div>
        <h2>React component lifecycle</h2>
        <p>1. Mount phase- component appeal on UI</p>
        <p>2. Updating phase- state & props</p>
        <p> 3. Unmount phase- component removed from UI</p>
      </div>
      <div>
        <h1>Use Effect</h1>
        <p>
          kya hota hai kyu use karte hai kaha use karte hai kaise use kar sakte
          hai steps kya hoga
        </p>
        {showTimer && <Timer />}
        <button onClick={() => setShowTimer((prev) => !prev)}>
          Un mount toggel
        </button>
        <p>Product- {count}</p>
        <input type="text" onInput={(e) => setName(e.target.value)} />
        {product.map((p) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </div>
      <div>
        <h2>Side Effect</h2>
        <p>
          kya hota hai kyu use karte hai kaha use karte hai kaise use kar sakte
          hai step kya hoga common example
        </p>
        <p>
          App -{count},{title}
        </p>
        <input type="text" onInput={(e) => setName(e.target.value)} />
        <p>{name}</p>
        <ul>
          {product.map((p) => (
            <li>{p.title}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default UseEffectInReact;
