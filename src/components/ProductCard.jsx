import React from 'react';

const ProductCard = ({ product, onEdit, onDelete }) => {
  const getCategoryColor = (category) => {
    const colors = {
      Electronics: 'from-blue-500 to-cyan-500',
      Furniture: 'from-amber-500 to-orange-500',
      Stationery: 'from-purple-500 to-pink-500',
      Default: 'from-indigo-500 to-purple-500',
    };
    return colors[category] || colors.Default;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-slate-100 hover:shadow-xl hover:border-indigo-200 transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-slate-800">{product.name}</h3>
        <span className={`px-3 py-1 text-xs font-semibold bg-gradient-to-r ${getCategoryColor(product.category)} text-white rounded-full shadow-sm`}>
          {product.category}
        </span>
      </div>
      
      {product.description && (
        <p className="text-slate-600 mb-4 line-clamp-2 text-sm leading-relaxed">{product.description}</p>
      )}
      
      <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-100">
        <div>
          <p className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            ${product.price}
          </p>
          <p className="text-sm text-slate-500 mt-1">Stock: <span className="font-semibold text-slate-700">{product.stock}</span></p>
        </div>
      </div>
      
      <div className="flex gap-2">
        <button
          onClick={() => onEdit(product)}
          className="flex-1 px-4 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all shadow-md hover:shadow-lg font-medium"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(product.id)}
          className="flex-1 px-4 py-2.5 bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-lg hover:from-rose-600 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 transition-all shadow-md hover:shadow-lg font-medium"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

