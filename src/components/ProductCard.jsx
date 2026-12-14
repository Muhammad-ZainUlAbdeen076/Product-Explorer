import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { dispatch } = useCart();

  const handleAddToCart = () => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
      },
    });
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col overflow-hidden">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-48 object-cover bg-slate-100"
      />
      <div className="p-4 flex flex-col flex-grow">
        <span className="self-start text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full mb-2">
          {product.category}
        </span>

        <h3 className="text-base font-bold text-slate-800 line-clamp-1 mb-1">
          {product.title}
        </h3>

        <p className="text-lg font-extrabold text-blue-600 mt-auto mb-4">
          ${product.price}
        </p>

        <div className="flex gap-2">
          <Link
            to={`/product/${product.id}`}
            className="flex-1 text-center text-sm font-medium border border-slate-300 text-slate-700 hover:bg-slate-100 py-2 rounded-lg transition"
          >
            Details
          </Link>
          <button
            onClick={handleAddToCart}
            className="flex-1 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition cursor-pointer"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}