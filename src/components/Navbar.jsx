import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar({ onToggleCart }) {
  const { totalItems } = useCart();

  return (
    <nav className="sticky top-0 z-40 bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold tracking-tight text-white hover:text-blue-400 transition"
        >
          <span>🛍️</span>
          <span>Product Explorer</span>
        </Link>

        <button
          onClick={onToggleCart}
          className="relative flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg transition cursor-pointer"
        >
          <span>Cart</span>
          <span className="bg-white text-blue-600 text-xs font-extrabold px-2 py-0.5 rounded-full">
            {totalItems}
          </span>
        </button>
      </div>
    </nav>
  );
}