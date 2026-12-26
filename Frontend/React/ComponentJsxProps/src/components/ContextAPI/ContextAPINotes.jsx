/* ============================================================================
   1. PROP DRILLING & CONTEXT API (Overview)
   ============================================================================
   - Prop Drilling:
     Jab hum parent component se data (props) ko deeply nested child component
     tak bhejne ke liye beech ke kai intermediate components se pass karte hain,
     bhale hi un beech wale components ko us data ki koi zarurat na ho.
     Flow: Main -> Parent -> Child -> GrandChild

   - Context API:
     React ka built-in feature hai jo bina har level par manually props pass kiye
     data ko directly kisi bhi nested component ke saath share karne deta hai.
     Common use cases: Auth/User data, Theme (Dark/Light), Language settings.
============================================================================ */


/* ============================================================================
   2. createContext
   ============================================================================
   - Kya hai?
     Ye ek React function hai jo ek naya Context object banata hai.
   - Syntax:
     const UserContex = createContext(defaultValue);
   - Important Points:
     1. Component ke bahar (top-level par) create kiya jata hai.
     2. Iske saath ek <UserContex.Provider value={...}> (ya React 19 mein 
        directly <UserContex value={...}>) milta hai jo data supply karta hai.
     3. 'defaultValue' sirf tab kaam aati hai jab component ke upar koi Provider
        wrap na kiya gaya ho.
============================================================================ */


/* ============================================================================
   3. useContext
   ============================================================================
   - Kya hai?
     Ye ek React Hook hai jo kisi Context object se current value read (consume)
     karne ke liye use hota hai.
   - Syntax:
     const data = useContext(UserContex);
   - Rules (Hooks ke standard rules follow karta hai):
     1. Sirf component ke top-level par call ho sakta hai.
     2. Conditional statements (if/else), loops, ya nested functions ke andar
        call NAHI kiya ja sakta.
     3. Sabse nazdeeki (nearest) upar wale Provider ki value return karta hai.
============================================================================ */


/* ============================================================================
   4. use (React 19+ API)
   ============================================================================
   - Kya hai?
     'use' React 19 mein introduce kiya gaya ek naya API/function hai jo Promises
     aur Context dono se value read kar sakta hai.
   - Syntax:
     const data = use(UserContex);
     const result = use(fetchPromise);
   - Special Power:
     Ye normal React Hooks ke rules se bound nahi hai! Ise hum 'if' conditions
     aur 'for' loops ke andar bhi call kar sakte hain.
============================================================================ */


/* ============================================================================
   5. useContext vs use (Key Differences)
   ============================================================================
   Feature             | useContext                     | use (React 19+)
   --------------------|--------------------------------|-------------------------------
   Type                | Standard React Hook            | React API (Not a strict Hook)
   Kya read karta hai? | Sirf Context                   | Context + Promises dono
   if / loop ke andar? | ❌ Nahi (Error dega)           | ✅ Haan (Conditionally call kar sakte hain)
   Early return ke baad| ❌ Allowed nahi hai            | ✅ Allowed hai
   React Version       | React 16.8+                    | React 19+
   Kab use karein?     | Normal/unconditional context   | Conditional context ya Promise
                       | reading ke liye                | resolve karne ke liye
============================================================================ */


/* ============================================================================
   6. <UserContex.Provider> vs <UserContex> (React 19 Update)
   ============================================================================
   - <UserContex.Provider value={...}> (Old / Traditional Syntax):
     1. React 16.8 se React 18 tak yahi standard tarika tha.
     2. Context object ke andar se '.Provider' property nikal kar wrap karna padta tha.
     3. React 19 mein abhi bhi kaam karta hai (backward compatible), par future 
        versions mein deprecate ho sakta hai.

     Example:
     <UserContex.Provider value="Sakir">
       <App />
     </UserContex.Provider>

   - <UserContex value={...}> (New React 19+ Syntax):
     1. React 19 se Context object ko directly JSX tag ki tarah Provider bana
        kar use kar sakte hain—'.Provider' likhne ki zarurat nahi hai.
     2. Code zyada clean aur short ho jata hai.
     3. Dono ka kaam aur behavior 100% same hai.

     Example:
     <UserContex value="Sakir">
       <App />
     </UserContex>

   - Quick Comparison:
     Feature         | <UserContex.Provider>       | <UserContex>
     ----------------|-----------------------------|-----------------------------
     React Version   | React 16.8+ (All versions)  | React 19+ only
     Syntax          | Thoda lamba (.Provider)     | Clean & direct
     Functionality   | Child components ko value   | Child components ko value
                     | supply karta hai            | supply karta hai (Exact same)
============================================================================ */
