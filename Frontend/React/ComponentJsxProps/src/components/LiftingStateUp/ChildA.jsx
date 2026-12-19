const ChildA = ({ count, increment }) => {
  return (
    <div className="bg-green-50/50 border border-green-200 rounded-xl p-5 flex flex-col items-center justify-between text-center">
      <h2 className="text-lg font-semibold text-gray-800">Child A</h2>
      <p className="text-3xl font-extrabold text-gray-900 my-4">{count}</p>
      <button
        onClick={increment}
        className="w-full py-2.5 px-4 bg-green-600 hover:bg-green-700 active:scale-95 text-white font-medium rounded-lg transition cursor-pointer shadow-sm"
      >
        Increment (+)
      </button>
    </div>
  );
};

export default ChildA;
