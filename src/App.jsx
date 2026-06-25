import { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from './components/ProductCard';
import CategoryFilter from './components/CategoryFilter';
import SearchBar from './components/SearchBar';
import LoadingSpinner from './components/LoadingSpinner';
import CartSidebar from './components/CartSidebar';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function App() {
  // ===============================
  // STATE
  // ===============================
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Challenge #3: Cart state
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // ===============================
  // FETCH PRODUCTS
  // ===============================
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(`${API_URL}/api/products?limit=50`);
        const data = response.data.data || [];
        setProducts(data);
        setFilteredProducts(data);
      } catch (err) {
        console.error('Fetch error:', err);
        setError('Gagal memuat produk. Pastikan backend running di port 3000!');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // ===============================
  // CHALLENGE #2: Filter by Category
  // ===============================
  useEffect(() => {
    let result = products;

    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.manufacturer?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProducts(result);
  }, [selectedCategory, searchQuery, products]);

  // ===============================
  // CHALLENGE #3: Cart Functions
  // ===============================
  const addToCart = (product) => {
    const alreadyInCart = cartItems.some(item => item._id === product._id);
    if (!alreadyInCart) {
      setCartItems([...cartItems, product]);
    }
  };

  const removeFromCart = (index) => {
    setCartItems(cartItems.filter((_, i) => i !== index));
  };

  // ===============================
  // RENDER
  // ===============================
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              🌿 Health E-Commerce
            </h1>
            <p className="text-gray-500 text-sm">Product Catalog</p>
          </div>

          {/* Cart Button */}
          <button
            onClick={() => setShowCart(true)}
            className="relative bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl font-semibold transition-colors flex items-center gap-2"
          >
            🛒 Keranjang
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cartItems.length}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">

        {/* Search Bar */}
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          totalResults={filteredProducts.length}
        />

        {/* Category Filter */}
        <CategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          products={products}
        />

        {/* Results Info */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-500 text-sm">
            Menampilkan <span className="font-semibold text-gray-700">{filteredProducts.length}</span> dari{' '}
            <span className="font-semibold text-gray-700">{products.length}</span> produk
            {selectedCategory !== 'All' && (
              <span className="ml-1">dalam kategori <span className="font-semibold text-green-600">{selectedCategory}</span></span>
            )}
          </p>
          {(selectedCategory !== 'All' || searchQuery) && (
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="text-sm text-red-400 hover:text-red-600"
            >
              ✕ Reset Filter
            </button>
          )}
        </div>

        {/* Content */}
        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center">
            <div className="text-4xl mb-3">⚠️</div>
            <p className="text-red-600 font-semibold">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
            >
              Coba Lagi
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-lg font-medium">Produk tidak ditemukan</p>
            <p className="text-sm mt-1">Coba kata kunci atau kategori lain</p>
          </div>
        ) : (
          /* Product Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard
                key={product._id}
                product={product}
                onAddToCart={addToCart}
                cartItems={cartItems}
              />
            ))}
          </div>
        )}
      </main>

      {/* Cart Sidebar */}
      {showCart && (
        <CartSidebar
          cartItems={cartItems}
          onRemoveFromCart={removeFromCart}
          onClose={() => setShowCart(false)}
        />
      )}
    </div>
  );
}

export default App;