// ===============================
// CHALLENGE #1: Tailwind CSS Card
// CHALLENGE #3: Add to Cart button
// ===============================

function ProductCard({ product, onAddToCart, cartItems }) {
  const isInCart = cartItems?.some(item => item._id === product._id);

  const formatPrice = (price) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);

  const getCategoryColor = (category) => {
    const colors = {
      'Vitamin': 'bg-green-100 text-green-800',
      'Supplement': 'bg-blue-100 text-blue-800',
      'Medicine': 'bg-red-100 text-red-800',
      'Medical Equipment': 'bg-purple-100 text-purple-800',
      'Other': 'bg-gray-100 text-gray-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    // Challenge #1: Card dengan Tailwind
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between border border-gray-100">
      {/* Product Image */}
      <div className="bg-gray-100 rounded-lg h-48 mb-4 flex items-center justify-center overflow-hidden">
        {product.imageUrl && !product.imageUrl.includes('placeholder') ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover rounded-lg"
          />
        ) : (
          <div className="text-gray-400 text-center">
            <div className="text-4xl mb-2">💊</div>
            <p className="text-sm">{product.category}</p>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="flex-1">
        {/* Category Badge */}
        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getCategoryColor(product.category)}`}>
          {product.category}
        </span>

        {/* Name */}
        <h3 className="font-bold text-gray-800 mt-2 mb-1 text-lg leading-tight">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-gray-500 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Manufacturer */}
        <p className="text-xs text-gray-400 mb-3">
          🏭 {product.manufacturer}
        </p>

        {/* Price & Stock */}
        <div className="flex justify-between items-center mb-4">
          <span className="text-green-600 font-bold text-xl">
            {formatPrice(product.price)}
          </span>
          <span className={`text-sm font-medium px-2 py-1 rounded ${
            product.stock > 10
              ? 'bg-green-50 text-green-600'
              : product.stock > 0
              ? 'bg-yellow-50 text-yellow-600'
              : 'bg-red-50 text-red-600'
          }`}>
            {product.stock > 0 ? `Stok: ${product.stock}` : 'Habis'}
          </span>
        </div>
      </div>

      {/* Challenge #3: Add to Cart Button */}
      <button
        onClick={() => onAddToCart(product)}
        disabled={product.stock === 0 || isInCart}
        className={`w-full py-2 px-4 rounded-lg font-semibold transition-all duration-200 ${
          product.stock === 0
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : isInCart
            ? 'bg-green-100 text-green-700 cursor-default'
            : 'bg-green-600 hover:bg-green-700 text-white active:scale-95'
        }`}
      >
        {product.stock === 0
          ? '❌ Stok Habis'
          : isInCart
          ? '✅ Ditambahkan'
          : '🛒 Tambah ke Keranjang'}
      </button>
    </div>
  );
}

export default ProductCard;