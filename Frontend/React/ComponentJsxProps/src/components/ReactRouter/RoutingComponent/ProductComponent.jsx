import React from "react";

const ProductComponent = () => {
  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-md border border-slate-200">
        <div className="border-b border-slate-200 pb-4 mb-6">
          <h1 className="text-2xl font-bold text-slate-800">Product</h1>
        </div>

        <p className="text-slate-600 leading-relaxed">
          Browse our product catalog and explore available items here.
        </p>
      </div>
    </div>
  );
};

export default ProductComponent;
