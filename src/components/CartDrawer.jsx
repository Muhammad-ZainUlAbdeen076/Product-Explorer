import { useCart } from "../context/CartContext";

export default function CartDrawer({ isOpen, onClose }) {
  const { cart, dispatch, totalPrice } = useCart();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex justify-end backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-80 sm:w-96 bg-white h-full p-5 flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center pb-3 border-b border-slate-200">
          <h2 className="text-xl font-bold text-slate-800">Your Cart</h2>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-800 text-xl font-bold px-2 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {cart.length === 0 ? (
          <p className="text-slate-500 text-center mt-14">
            Your cart is empty.
          </p>
        ) : (
          <>
            <div className="flex-grow overflow-y-auto my-4 space-y-4 pr-1">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 pb-3 border-b border-slate-100"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded-lg bg-slate-100 shrink-0"
                  />
                  <div className="flex-grow">
                    <h4 className="text-sm font-bold text-slate-800 line-clamp-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-500 my-1">
                      ${item.price} each
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <button
                        onClick={() =>
                          dispatch({
                            type: "UPDATE_QUANTITY",
                            payload: {
                              id: item.id,
                              quantity: item.quantity - 1,
                            },
                          })
                        }
                        className="w-7 h-7 flex items-center justify-center border border-slate-300 rounded hover:bg-slate-100 font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="text-sm font-semibold w-5 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          dispatch({
                            type: "UPDATE_QUANTITY",
                            payload: {
                              id: item.id,
                              quantity: item.quantity + 1,
                            },
                          })
                        }
                        className="w-7 h-7 flex items-center justify-center border border-slate-300 rounded hover:bg-slate-100 font-bold cursor-pointer"
                      >
                        +
                      </button>
                      <button
                        onClick={() =>
                          dispatch({ type: "REMOVE_ITEM", payload: item.id })
                        }
                        className="ml-auto text-xs text-red-600 hover:bg-red-50 px-2 py-1 rounded font-medium cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-200">
              <div className="flex justify-between items-center mb-4">
                <span className="text-base font-semibold text-slate-600">
                  Total:
                </span>
                <span className="text-xl font-extrabold text-slate-900">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>
              <button
                onClick={() => dispatch({ type: "CLEAR_CART" })}
                className="w-full py-2.5 border border-red-500 text-red-600 hover:bg-red-50 font-semibold rounded-lg transition cursor-pointer"
              >
                Clear Cart
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}