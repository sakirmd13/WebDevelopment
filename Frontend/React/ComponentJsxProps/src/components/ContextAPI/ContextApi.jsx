import React, { createContext } from "react";
import Context from "./Context";

// Step 1: Context create kar rahe hain
// createContext(null) ka matlab default value null hogi
// Export kiya hai taaki doosri files mein use kar sakein
export let UserContex = createContext(null);

// Step 2: Data define kar rahe hain
// Ye data hum Context Provider ke through share karenge
let userName = "wahid";

// Step 3: Main ContextApi Component
const ContextApi = () => {
  return (
    <div>
      {/* Step 4: Provider ke through data provide kar rahe hain */}
      {/* value={userName} se "wahid" value share hogi */}
      <UserContex.Provider value={userName}>
        {/* Context component Provider ke andar render hoga */}
        <Context />
      </UserContex.Provider>

      {/* react 19 me provider ka use nahi karne se bhi same kaam hota hai  */}
      {/* <UserContex value={userName}></UserContex> */}
    </div>
  );
};

export default ContextApi;
