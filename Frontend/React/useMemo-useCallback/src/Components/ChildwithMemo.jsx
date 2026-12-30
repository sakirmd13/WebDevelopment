
import { memo } from "react";

// React.memo component ko memoize karta hai.
// Same props hone par unnecessary re-render skip hota hai.

const ChildwithMemo = memo(() => {

  console.log("ChildwithMemo Re-render");

  return (
    <div>
      <h2>Child With Memo</h2>
      <p>Ye component React.memo use kar raha hai.</p>
    </div>
  );
});

export default ChildwithMemo;
