import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="flex justify-center items-center gap-2 mt-6">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`px-5 py-2.5 rounded-xl border-2 font-semibold transition-all ${
          currentPage === 1
            ? 'bg-slate-100 text-slate-400 cursor-not-allowed border-slate-200'
            : 'bg-white text-slate-700 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 border-slate-300 hover:border-indigo-300 shadow-sm hover:shadow-md'
        }`}
      >
        Previous
      </button>
      
      <div className="flex gap-1">
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`px-5 py-2.5 rounded-xl border-2 font-semibold transition-all ${
              currentPage === page
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-indigo-600 shadow-lg'
                : 'bg-white text-slate-700 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 border-slate-300 hover:border-indigo-300 shadow-sm hover:shadow-md'
            }`}
          >
            {page}
          </button>
        ))}
      </div>
      
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`px-5 py-2.5 rounded-xl border-2 font-semibold transition-all ${
          currentPage === totalPages
            ? 'bg-slate-100 text-slate-400 cursor-not-allowed border-slate-200'
            : 'bg-white text-slate-700 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 border-slate-300 hover:border-indigo-300 shadow-sm hover:shadow-md'
        }`}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;

