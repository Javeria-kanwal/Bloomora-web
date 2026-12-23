import ProductCard from './ProductCard';

export default function ProductGrid({ products, emptyTitle, emptyDescription, onReset }) {
  if (!products || products.length === 0) {
    return (
      <div className="py-16 px-6 text-center rounded-3xl bg-[#FAF6F0] border border-[#292929]/8">
        <h3 className="font-serif text-3xl text-[#292929] mb-2">
          {emptyTitle || 'No floral arrangements found'}
        </h3>
        <p className="text-sm text-[#5C5855] max-w-md mx-auto mb-6">
          {emptyDescription || 'Try clearing your active search or choosing another botanical category.'}
        </p>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="px-6 py-2.5 rounded-full bg-[#292929] text-[#FFFDF8] text-sm font-medium hover:bg-[#C98795] transition-colors"
          >
            Reset Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
