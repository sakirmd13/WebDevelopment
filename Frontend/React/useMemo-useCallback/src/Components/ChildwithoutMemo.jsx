
const ChildwithoutMemo = ({ count }) => {

  // Parent re-render hone par ye component bhi re-render hoga.
  console.log("ChildwithoutMemo Re-render");

  return (
    <div>
      <h2>Child Without Memo</h2>

      {/* Parent se receive hua count */}
      <p>Child Count: {count}</p>
    </div>
  );
};

export default ChildwithoutMemo;
