import ProductCard from "./ProductCard";
import { useAppContext } from "../context/AppContext";

const BestSeller = () => {
  const { products } = useAppContext();

  return (
    <div className="mt-20 px-2">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-2xl md:text-3xl font-semibold text-gray-800">
          🔥 Best Sellers
        </p>

        <span className="hidden md:block text-sm text-indigo-500 cursor-pointer hover:underline">
          View all
        </span>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products?.length > 0 ? (
          products
            .slice(0, 5)
            .map((product) => (
              <div
                key={product._id}
                className="transition-transform duration-300 hover:-translate-y-1"
              >
                <ProductCard product={product} />
              </div>
            ))
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500 animate-pulse">
              Loading best sellers...
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BestSeller;
