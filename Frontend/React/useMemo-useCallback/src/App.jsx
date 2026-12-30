import React from "react";
import WithOutUseMemo from "./Components/withOutUseMemo";
import WithUseMemo from "./Components/WithUseMemo";
import UseCallBack from "./Components/UseCallBack";

const App = () => {
  return (
    <div>
      {/* <WithOutUseMemo />
      <WithUseMemo /> */}
      <UseCallBack />
    </div>
  );
};

export default App;
