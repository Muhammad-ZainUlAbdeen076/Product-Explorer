import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { dispatch } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSingleProduct = async () => {
      try {
        setLoading(true);
        setError(null);
       const res = await fetch(`https://fakestoreapi.com/products/${id}`);
if (!res.ok) throw new Error("Product not found");
const data = await res.json();
setProduct({
  ...data,
  thumbnail: data.image,
  rating: data.rating?.rate || 4.5,
})} catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSingleProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-3">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-600 font-medium">Loading details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-lg">
          Error: {error}
        </div>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium mb-6"
      >
        ← Back to Products
      </Link>

      <div className="bg-white p-6 md:p-10 rounded-2xl border border-slate-200 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="bg-slate-50 rounded-xl p-6 flex justify-center">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="max-h-80 object-contain"
            />
          </div>

          <div className="flex flex-col gap-3">
            <span className="self-start text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
              {product.category}
            </span>

            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">
              {product.title}
            </h1>

            <p className="text-sm text-slate-500">
              Brand: <span className="font-semibold">{product.brand || "Generic"}</span>
            </p>

            <div className="flex items-center gap-2 text-sm font-medium text-amber-600">
              <span>⭐ {product.rating} / 5</span>
            </div>

            <p className="text-slate-600 leading-relaxed my-2">
              {product.description}
            </p>

            <p className="text-3xl font-extrabold text-blue-600 my-2">
              ${product.price}
            </p>

            <button
              onClick={() =>
                dispatch({
                  type: "ADD_ITEM",
                  payload: {
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    thumbnail: product.thumbnail,
                  },
                })
              }
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition cursor-pointer mt-2"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}