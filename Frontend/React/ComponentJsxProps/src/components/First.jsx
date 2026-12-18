
/*
==========================================================
                FIRST REACT COMPONENT
==========================================================

DEFINITION: COMPONENT

React Component ek reusable aur independent part of UI
hota hai jise hum JavaScript function ya class ke
through create kar sakte hain.

Example:

Ek website mein alag-alag components ho sakte hain:

1. Navbar
2. Header
3. Sidebar
4. ProductCard
5. Footer

Har component apna specific UI represent karta hai.

DEFINITION: FUNCTIONAL COMPONENT

Functional Component ek JavaScript function hota hai
jo React mein UI return karta hai.

PURPOSE:

1. UI ko small parts mein divide karna.
2. Code ko reusable banana.
3. Application ko maintain karna easy banana.
4. Har component ki responsibility separate rakhna.

IS FILE MEIN HUM SEEKHENGE:

1. Arrow Function
2. Functional Component
3. JSX
4. Return Statement
5. Default Export

==========================================================
*/


// STEP 1: FUNCTIONAL COMPONENT CREATE KARNA

const First = () => {

  /*
  ARROW FUNCTION:

  Arrow Function JavaScript mein function likhne ka
  ek modern aur short syntax hai.

  Normal Function:

  function First() {
    return <h1>Hello</h1>;
  }

  Arrow Function:

  const First = () => {
    return <h1>Hello</h1>;
  }

  EXPLANATION:

  const:
  Constant variable declare karta hai.

  First:
  Component ka naam hai.

  () :
  Function parameters ke liye use hota hai.

  => :
  Arrow Function operator hai.

  {} :
  Function body define karta hai.

  NOTE:

  React component ka naam PascalCase mein hona chahiye.
  Isliye First ka F capital hai.
  */


  // STEP 2: JSX RETURN KARNA

  return (

    <div>

      {/* JSX COMMENT */}

      {/*
      JSX COMMENT KYA HAI?

      JSX ke andar normal JavaScript comments directly
      nahi likh sakte.

      JSX ke andar comments likhne ke liye
      curly braces aur block comment use karte hain.

      Syntax:

      {/* Comment */}

    

      <h1>Hello Sakir</h1>

      {/*
      h1:

      HTML heading element hai.

      Iske andar hum heading text likhte hain.

      React component browser mein is heading ko
      display karega.
      */}

    </div>
  );

  /*
  RETURN STATEMENT:

  JavaScript function se output return karta hai.

  React Functional Component mein return ke andar
  JSX ya React elements return kiye jate hain.

  React returned elements ke according UI render karta hai.
  */
};


// STEP 3: DEFAULT EXPORT

export default First;

/*
IMPORT EXAMPLE:

App.jsx:

import First from "./components/First";

USAGE:

<First />

Jab App component render hoga, toh First component
ka UI bhi render hoga.

NOTE:

Modern JSX Transform mein React ko explicitly import
karna zaroori nahi hai.

Isliye:

import React from "react";

Is simple component mein unnecessary hai.
*/
