import { categories } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const Category = () => {
  const { navigate } = useAppContext();

  return (
    <div className="mt-20 px-2">
      <p className="text-2xl md:text-3xl font-semibold text-gray-800 text-center">
        Shop by Categories
      </p>

      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-6 place-items-center">
        {categories.map((category, index) => (
          <div
            key={index}
            onClick={() => {
              navigate(`/products/${category.path.toLowerCase()}`);
              scrollTo(0, 0);
            }}
            style={{ backgroundColor: category.bgColor }}
            className="
              group cursor-pointer
              w-full max-w-[140px]
              py-6 px-3
              rounded-xl
              flex flex-col items-center justify-center gap-3
              shadow-md
              hover:shadow-xl
              hover:-translate-y-1
              transition-all duration-300
            "
          >
            <img
              src={category.image}
              alt={category.text}
              className="
                max-w-24
                transition-transform duration-300
                group-hover:scale-110
              "
            />

            <p className="text-sm font-semibold text-gray-800 text-center">
              {category.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;
