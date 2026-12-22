
import React from "react";

/*
==========================================================
TOPIC: REACT LISTS AND KEYS
SUBTOPIC: UNDERSTANDING KEYS IN REACT

React mein jab humein multiple elements render karne hote
hain, tab hum aksar JavaScript ke map() method ka use karte hain.

React ko har list item ki unique identity batane ke liye
key prop ka use kiya jata hai.
==========================================================
*/

const Key = () => {

  // Students ek JavaScript array hai.
  // Is array ke andar 5 students ke names store hain.

  const students = ["Sakir", "Wasid", "Raquib", "Zoya", "Adil"];

  return (
    <div>

      {/* ==================================================
          SECTION 1: WHAT IS KEY IN REACT?
          ==================================================

          DEFINITION:

          Key React ka ek special attribute hai jo list ke
          har element ko unique identity provide karta hai.

          Simple example:

          School mein har student ka ek Roll Number hota hai.

          Agar do students ka naam same bhi ho, toh unka
          Roll Number unhe alag identify karne mein help karta hai.

          Isi tarah React mein key har list item ko identify
          karne mein help karti hai.

          KEY KA USE KYUN KARTE HAIN?

          1. React ko list items identify karne mein help karti hai.
          2. React ko pata chalta hai kaunsa item add hua.
          3. React ko pata chalta hai kaunsa item remove hua.
          4. React ko pata chalta hai kaunsa item update hua.
          5. List update hone par unnecessary DOM changes
             ko avoid karne mein help karti hai.

          IMPORTANT:
          Key React ke reconciliation process ka hissa hai.
      */}

      <div>
        <h1>What is Key in React?</h1>

        <p>
          Key is a special attribute in React that helps
          identify each element in a list uniquely.
        </p>

        {/* 
          map() METHOD:

          map() JavaScript array method hai.

          Ye array ke har item par callback function run karta hai
          aur ek naya array return karta hai.

          Yahan:
          student = current student ka name

          Har student ke liye ek li element create hoga.

          key={student}:
          Har student ka name uski key ban raha hai.

          Example:
          Sakir -> key="Sakir"
          Wasid -> key="Wasid"
          Raquib -> key="Raquib"
          Zoya   -> key="Zoya"
          Adil   -> key="Adil"

          Sabhi keys unique hain, isliye is example mein
          student name ko key ke roop mein use karna theek hai.
        */}

        <ul>
          {students.map((student) => (
            <li key={student}>{student}</li>
          ))}
        </ul>
      </div>


      {/* ==================================================
          SECTION 2: WHY DO WE USE KEYS?
          ==================================================

          Real-life example:

          Maan lo school mein 100 students hain.

          Agar teacher ko kisi student ko identify karna hai,
          toh unique roll number se identify karna easy hoga.

          React bhi list items ko identify karne ke liye
          unique keys ka use karta hai.

          Jab list change hoti hai, React previous list aur
          new list ko compare karne mein keys ka use karta hai.

          Is process ko reconciliation kehte hain.
      */}

      <div>
        <h2>Why do we use Keys?</h2>

        <ul>
          <li>To identify each list item uniquely.</li>
          <li>To detect which items are added.</li>
          <li>To detect which items are removed.</li>
          <li>To detect which items are updated or moved.</li>
          <li>To help React update the UI efficiently.</li>
        </ul>
      </div>


      {/* ==================================================
          SECTION 3: WHAT HAPPENS WITHOUT KEYS?
          ==================================================

          Agar hum list ke elements mein key provide nahi karte,
          toh React development mode mein warning show karta hai.

          Example:

          students.map((student) => (
            <li>{student}</li>
          ))

          WARNING:
          Each child in a list should have a unique "key" prop.

          IMPORTANT:

          Key na dene ka matlab ye nahi ki application
          immediately crash ho jayegi.

          Lekin React ko list items ki identity track karne
          mein problem ho sakti hai.

          Is wajah se:
          1. Development warning milti hai.
          2. List changes ko correctly track karna difficult hota hai.
          3. Component state galat item ke saath associate ho sakti hai.
          4. Unnecessary DOM updates ho sakte hain.

          Isliye list render karte waqt proper key deni chahiye.
      */}

      <div>
        <h2>What happens without Keys?</h2>

        <ul>
          <li>React warning show karta hai (development mode).</li>
          <li>List items ki identity track karna difficult hota hai.</li>
          <li>Component state incorrect item se associate ho sakti hai.</li>
          <li>List update ke waqt unexpected behaviour ho sakta hai.</li>
        </ul>
      </div>


      {/* ==================================================
          SECTION 4: RULES OF KEYS IN REACT
          ==================================================

          RULE 1: KEYS MUST BE UNIQUE AMONG SIBLINGS

          Ek hi list ke sibling elements ki keys unique honi chahiye.

          Wrong:
          <li key="1">Sakir</li>
          <li key="1">Wasid</li>

          Correct:
          <li key="1">Sakir</li>
          <li key="2">Wasid</li>


          RULE 2: KEYS MUST BE STABLE

          Ek item ki key renders ke beech change nahi honi chahiye.

          Agar same item ki key har render par change hogi,
          toh React use naya item samajh sakta hai.

          Isse component remount ho sakta hai aur state reset
          ho sakti hai.


          RULE 3: DO NOT USE RANDOM VALUES AS KEYS

          Wrong:
          <li key={Math.random()}>{student}</li>

          Har render par random key change hogi.

          Isse React existing elements ko preserve nahi kar payega.


          RULE 4: AVOID ARRAY INDEX WHEN LIST CAN CHANGE

          Wrong in a changing list:
          students.map((student, index) => (
            <li key={index}>{student}</li>
          ))

          Agar list ke beginning mein item insert ya delete hua,
          toh indexes change ho sakte hain.

          Isse component state galat item ke saath associate
          ho sakti hai.

          Lekin static list mein index use karna acceptable hai,
          jab list reorder, insert ya delete nahi hoti.


          RULE 5: KEY IS NOT AVAILABLE AS A NORMAL PROP

          key React ka special prop hai.

          Tum child component ke andar props.key se key
          access nahi kar sakte.

          Agar child ko ID bhi chahiye, toh ID ko separately pass karo.

          Example:
          <Student key={student.id} id={student.id} />

          ==================================================
      */}

      <div>
        <h2>Rules of Keys in React</h2>

        <ul>
          <li>
            Keys must be unique among sibling elements.
          </li>

          <li>
            Keys must be stable across renders.
          </li>

          <li>
            Never use random values like Math.random() as keys.
          </li>

          <li>
            Avoid array index as key when list items can change,
            reorder, insert or delete.
          </li>

          <li>
            Key is a special React prop and is not available
            inside child component through props.key.
          </li>
        </ul>
      </div>


      {/* ==================================================
          SECTION 5: WRONG VS RIGHT EXAMPLE
          ==================================================

          WRONG APPROACH:

          <li key={Math.random()}>{student}</li>

          Problem:
          Har render par new random key generate hogi.

          RIGHT APPROACH:

          <li key={student}>{student}</li>

          Is example mein student names unique aur stable hain,
          isliye names ko key ke roop mein use kar sakte hain.

          Real-world applications mein database ID use karna
          generally better hota hai.
      */}

      <div>
        <h2>Wrong vs Right</h2>

        <p>Wrong: Random key</p>

        <p>Right: Stable unique ID</p>
      </div>

    </div>
  );
};

export default Key;
