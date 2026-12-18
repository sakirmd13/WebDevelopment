
/*
==========================================================
          DIRECT DEFAULT EXPORT IN REACT
==========================================================

DEFINITION:

Direct Default Export ka matlab hai ki hum kisi
function ya React component ko declare karte waqt hi
use default export kar dete hain.

Ismein component ko pehle alag se variable mein
store karne aur baad mein export karne ki zarurat nahi hoti.

PURPOSE:

Jab hum kisi file mein ek main component create karte hain,
toh hum directly us component ko default export kar sakte hain.

SYNTAX:

export default function ComponentName() {
  return <h1>Hello World</h1>;
}

WORKING:

1. export default:
   Function ko current module ka default export banata hai.

2. function:
   JavaScript function declare karta hai.

3. ComponentName:
   Function aur React component ka naam hai.

4. return:
   Component ka JSX UI return karta hai.

IMPORTANT RULES:

1. Ek file mein ek hi default export allowed hai.
2. Import karte waqt {} nahi lagate.
3. Import ke waqt local name change kar sakte hain.
4. Ye JavaScript function declaration syntax hai.

==========================================================
                  PRACTICAL EXAMPLE
==========================================================
*/


// STEP 1: DIRECT DEFAULT EXPORT

export default function ExportDefault() {

  /*
  Yahan hum ExportDefault naam ka Functional Component
  create kar rahe hain.

  Is example mein function declaration ke saath hi
  export default likha gaya hai.

  Isliye alag se ye likhne ki zarurat nahi hai:

  export default ExportDefault;

  NOTE:

  Ye syntax function declaration ke saath use hota hai.
  export default const Component = () => {} valid syntax
  nahi hai.
  */


  // STEP 2: JSX RETURN

  return (
    <div>

      <h1>Export default</h1>

      <p>
        Direct Default Export mein component ko create
        karte waqt hi default export kar diya jata hai.
      </p>

    </div>
  );

  /*
  React is returned JSX ko component ke UI ke roop mein
  use karta hai.

  Jab App.jsx mein <ExportDefault /> likhenge,
  tab ye UI render hoga.
  */
}


/*
==========================================================
                 IMPORT EXAMPLE
==========================================================

App.jsx mein:

import ExportDefault from "./components/ExportDefault";

Yahan ExportDefault import ka local name hai.

Default Export hone ke karan curly braces {} nahi hain.

==========================================================
                  USAGE EXAMPLE
==========================================================

App.jsx ke return ke andar:

<ExportDefault />

==========================================================
*/
