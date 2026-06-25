// ===============================
// CHALLENGE #2: Category Filter
// ===============================

const CATEGORIES = ['All', 'Vitamin', 'Supplement', 'Medicine', 'Medical Equipment', 'Other'];

function CategoryFilter({ selectedCategory, onCategoryChange, products }) {
  const getCategoryCount = (category) => {
    if (category === 'All') return products.length;
    return products.filter(p => p.category === category).length;
  };

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {CATEGORIES.map(category => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
            selectedCategory === category
              ? 'bg-green-600 text-white shadow-md'
              : 'bg-white text-gray-600 border border-gray-200 hover:border-green-400 hover:text-green-600'
          }`}
        >
          {category}
          <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${
            selectedCategory === category
              ? 'bg-green-500 text-white'
              : 'bg-gray-100 text-gray-500'
          }`}>
            {getCategoryCount(category)}
          </span>
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;