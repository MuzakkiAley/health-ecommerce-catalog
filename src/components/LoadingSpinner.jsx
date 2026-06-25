function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="animate-spin rounded-full h-16 w-16 border-4 border-green-200 border-t-green-600 mb-4"></div>
      <p className="text-gray-500 font-medium">Memuat produk...</p>
    </div>
  );
}

export default LoadingSpinner;