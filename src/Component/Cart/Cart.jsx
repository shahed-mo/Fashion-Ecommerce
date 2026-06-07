import { useSelector } from 'react-redux';
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity
} from '../Slicer/CartSlicer';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);

  const itemTotal = (item) => (item.price || item.Price) * item.quantity;

  const subTotal = cartItems.reduce(
    (total, item) => total + itemTotal(item),
    0
  );

  const tax = subTotal * 0.08;
  const EstimatedShipping = 15;
  const orderSummary = subTotal + EstimatedShipping + tax;

  return (
    <div className="cartContainer space-y-6 p-6">
      <h1 className="text-3xl font-semibold mb-10 text-on-surface">
        Shopping Bag
      </h1>

      {cartItems.length === 0 ? (
        <p className="text-lg font-medium text-on-surface-variant">
          Your cart is empty.
        </p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* LEFT SIDE */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="neomorph-raised bg-surface rounded-xl p-6 flex flex-col sm:flex-row items-center gap-6"
                >
                  {/* IMAGE */}
                  <div className="w-32 h-40 neomorph-inset rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={item.images?.[0] || item.Pimg}
                      alt={item.title || item.header}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* INFO */}
                  <div className="flex-grow text-left space-y-2">
                    <h3 className="text-lg font-semibold text-on-surface ml-2">
                      {item.title || item.header}
                    </h3>

                    <div className="flex items-center justify-center sm:justify-start gap-4">
                      <button
                        onClick={() => dispatch(decreaseQuantity(item.id))}
                        className="neomorph-raised w-8 h-8 rounded-full flex items-center justify-center text-primary active:neomorph-inset transition-all"
                      >
                        <span className="material-symbols-outlined text-sm">
                          remove
                        </span>
                      </button>

                      <span className="font-medium px-2">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => dispatch(increaseQuantity(item.id))}
                        className="neomorph-raised w-8 h-8 rounded-full flex items-center justify-center text-primary active:neomorph-inset transition-all"
                      >
                        <span className="material-symbols-outlined text-sm">
                          add
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* PRICE + DELETE */}
                  <div className="text-right flex flex-col items-center sm:items-end justify-between h-full">
                    <span className="text-xl font-semibold text-[#6366f1]">
                      {itemTotal(item).toFixed(2)}
                    </span>

                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="mt-4 sm:mt-0 text-on-surface-variant hover:text-error transition-colors p-2 rounded-lg neomorph-raised active:neomorph-inset"
                    >
                      <span className="material-symbols-outlined">
                        delete
                      </span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* AI RECOMMENDATION */}
            <div className="neomorph-raised bg-surface rounded-xl p-8 border border-white/20">
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="material-symbols-outlined text-[#7c3aed]"
                >
                  auto_awesome
                </span>
                <span className="text-sm font-semibold tracking-wide text-[#7c3aed] uppercase">
                  AI Stylist Recommendation
                </span>
              </div>

              <div className="flex flex-col md:flex-row items-center gap-6">
                <p className="text-on-surface-variant flex-grow">
                  "Our AI predicts the{" "}
                  <span className="text-on-surface font-semibold">
                    Silk Camisole in Ivory
                  </span>{" "}
                  would complete this look perfectly based on your current selection."
                </p>

                <button className="neomorph-raised px-6 py-3 rounded-xl text-[#6366f1] font-semibold whitespace-nowrap hover:text-[#7c3aed] transition-all active:neomorph-inset">
                  View Suggestion
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-4">
            <div className="sticky top-28">
              <div className="neomorph-raised bg-surface rounded-2xl p-8 space-y-6">
                <h2 className="text-xl font-semibold text-on-surface border-b border-outline-variant/30 pb-4">
                  Order Summary
                </h2>

                <div className="space-y-4">
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Subtotal</span>
                    <span className="font-medium">
                      ${subTotal.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between text-on-surface-variant">
                    <span>Estimated Shipping</span>
                    <span className="font-medium">
                      ${EstimatedShipping.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between text-on-surface-variant">
                    <span>Tax</span>
                    <span className="font-medium">
                      ${tax.toFixed(2)}
                    </span>
                  </div>

                  <div className="neomorph-inset p-4 rounded-xl flex items-center justify-between gap-2">
                    <input
                      className="bg-transparent border-none focus:ring-0 text-on-surface w-full placeholder:text-outline"
                      placeholder="Promo code"
                      type="text"
                    />
                    <button className="text-[#6366f1] font-semibold text-sm">
                      Apply
                    </button>
                  </div>
                </div>

                <div className="pt-6 border-t border-outline-variant/30 flex justify-between items-center">
                  <span className="text-lg font-semibold text-on-surface">
                    Total
                  </span>
                  <span className="text-2xl font-bold text-[#6366f1]">
                    ${orderSummary.toFixed(2)}
                  </span>
                </div>

                <Link
                  to="/checkout"
                  className="w-full neomorph-raised bg-[#6366f1] text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-[#6366f1]/90 transition-all active:neomorph-inset shadow-lg"
                >
                  Proceed to Checkout
                  <span className="material-symbols-outlined">
                    arrow_forward
                  </span>
                </Link>

                <div className="flex items-center justify-center gap-4 pt-4 grayscale opacity-60">
                  <span className="material-symbols-outlined">
                    credit_card
                  </span>
                  <span className="material-symbols-outlined">
                    account_balance_wallet
                  </span>
                  <span className="material-symbols-outlined">
                    shield
                  </span>
                </div>
              </div>

              <div className="mt-8 neomorph-raised bg-surface-container-low rounded-xl p-6 text-center">
                <p className="text-on-surface-variant text-sm">
                  Free returns on all orders within 30 days. Shop with confidence.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;