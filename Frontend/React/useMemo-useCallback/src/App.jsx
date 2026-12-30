import React from "react";
import WithOutUseMemo from "./Components/withOutUseMemo";
import WithUseMemo from "./Components/WithUseMemo";

const App = () => {
  return (
    <div>
      <WithOutUseMemo />
      <WithUseMemo />
    </div>
  );
};

export default App;
