const ChildB = ({ count, decrement }) => {
  return (
    <div className="bg-red-50/50 border border-red-200 rounded-xl p-5 flex flex-col items-center justify-between text-center">
      <h2 className="text-lg font-semibold text-gray-800">Child B</h2>
      <p className="text-3xl font-extrabold text-gray-900 my-4">{count}</p>
      <button
        onClick={decrement}
        className="w-full py-2.5 px-4 bg-red-600 hover:bg-red-700 active:scale-95 text-white font-medium rounded-lg transition cursor-pointer shadow-sm"
      >
        Decrement (-)
      </button>
    </div>
  );
};

export default ChildB;
