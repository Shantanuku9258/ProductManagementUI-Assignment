import React, { useState, useMemo, useCallback } from 'react';
import SearchBar from './components/SearchBar';
import ProductCard from './components/ProductCard';
import ProductTable from './components/ProductTable';
import ProductForm from './components/ProductForm';
import Pagination from './components/Pagination';
import { debounce } from './utils/debounce';

const PRODUCTS_PER_PAGE = 6;

function App() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Laptop Pro',
      price: 1299.99,
      category: 'Electronics',
      stock: 15,
      description: 'High-performance laptop for professionals',
    },
    {
      id: 2,
      name: 'Wireless Mouse',
      price: 29.99,
      category: 'Electronics',
      stock: 50,
      description: 'Ergonomic wireless mouse with long battery life',
    },
    {
      id: 3,
      name: 'Office Chair',
      price: 199.99,
      category: 'Furniture',
      stock: 20,
      description: 'Comfortable ergonomic office chair',
    },
    {
      id: 4,
      name: 'Desk Lamp',
      price: 45.99,
      category: 'Furniture',
      stock: 30,
      description: 'LED desk lamp with adjustable brightness',
    },
    {
      id: 5,
      name: 'Notebook Set',
      price: 12.99,
      category: 'Stationery',
      stock: 100,
      description: 'Set of 3 premium notebooks',
    },
    {
      id: 6,
      name: 'Pen Holder',
      price: 8.99,
      category: 'Stationery',
      stock: 75,
      description: 'Modern pen holder for your desk',
    },
    {
      id: 7,
      name: 'Monitor Stand',
      price: 79.99,
      category: 'Furniture',
      stock: 25,
      description: 'Adjustable monitor stand with storage',
    },
    {
      id: 8,
      name: 'Keyboard',
      price: 89.99,
      category: 'Electronics',
      stock: 40,
      description: 'Mechanical keyboard with RGB lighting',
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('card'); // 'card' or 'list'
  const [currentPage, setCurrentPage] = useState(1);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Debounced search handler
  const debouncedSearch = useCallback(
    debounce((term) => {
      setDebouncedSearchTerm(term);
      setCurrentPage(1);
    }, 500),
    []
  );

  const handleSearchChange = (term) => {
    setSearchTerm(term);
    debouncedSearch(term);
  };

  // Filter products based on search term
  const filteredProducts = useMemo(() => {
    if (!debouncedSearchTerm.trim()) {
      return products;
    }
    return products.filter((product) =>
      product.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
    );
  }, [products, debouncedSearchTerm]);

  // Paginate products
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const endIndex = startIndex + PRODUCTS_PER_PAGE;
    return filteredProducts.slice(startIndex, endIndex);
  }, [filteredProducts, currentPage]);

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);

  const handleAddProduct = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      if (paginatedProducts.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    }
  };

  const handleFormSubmit = (formData) => {
    if (editingProduct) {
      setProducts((prev) =>
        prev.map((p) => (p.id === editingProduct.id ? { ...formData, id: editingProduct.id } : p))
      );
    } else {
      const newProduct = {
        ...formData,
        id: Date.now(),
      };
      setProducts((prev) => [...prev, newProduct]);
    }
    setShowForm(false);
    setEditingProduct(null);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen stylish-bg relative">
      <div className="container mx-auto px-4 py-8 max-w-7xl relative z-10">
        <header className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Product Management
          </h1>
          <p className="text-slate-600">Manage your products efficiently</p>
        </header>

        {showForm ? (
          <div className="mb-8">
            <ProductForm
              product={editingProduct}
              onSubmit={handleFormSubmit}
              onCancel={handleCancelForm}
            />
          </div>
        ) : (
          <>
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex-1">
                <SearchBar searchTerm={searchTerm} onSearchChange={handleSearchChange} />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleAddProduct}
                  className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg hover:from-emerald-600 hover:to-teal-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-all shadow-md hover:shadow-lg whitespace-nowrap font-medium"
                >
                  + Add Product
                </button>
                <div className="flex border-2 border-slate-200 rounded-lg overflow-hidden shadow-sm">
                  <button
                    onClick={() => setViewMode('card')}
                    className={`px-4 py-2 ${
                      viewMode === 'card'
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md'
                        : 'bg-white text-slate-700 hover:bg-slate-50'
                    } transition-all`}
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                      />
                    </svg>
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`px-4 py-2 ${
                      viewMode === 'list'
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md'
                        : 'bg-white text-slate-700 hover:bg-slate-50'
                    } transition-all`}
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center border-2 border-slate-200">
                <p className="text-slate-500 text-lg">No products found matching your search.</p>
              </div>
            ) : (
              <>
                {viewMode === 'card' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                    {paginatedProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onEdit={handleEditProduct}
                        onDelete={handleDeleteProduct}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="mb-6">
                    <ProductTable
                      products={paginatedProducts}
                      onEdit={handleEditProduct}
                      onDelete={handleDeleteProduct}
                    />
                  </div>
                )}

                {totalPages > 1 && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;

