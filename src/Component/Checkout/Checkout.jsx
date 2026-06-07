import {useSelector} from 'react-redux'
const Checkout = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * (item.quantity || 1), 0);
    const tax = subtotal * 0.08; // Assuming 8% tax
    const total = subtotal + tax;
  return (
    <div className="checkout  mx-auto px-8 py-12">
        <h1 className="text-3xl font-semibold mb-10 text-on-surface">Shopping Bag</h1>
        {cartItems.length === 0 ? (
            <p className="text-lg text-on-surface/70">Your shopping bag is empty.</p>
        ) : (
            <div className="checkout-items space-y-6">
                <div className="flex items-center justify-between max-w-2xl mx-auto mb-16 relative">
                <div className="absolute top-1/2 left-0 w-full h-2 bg-surface neomorph-inset -translate-y-1/2 -z-10 rounded-full"></div>
                <div className="flex flex-col items-center gap-2 group">
                    <div className="w-12 h-12 rounded-full bg-surface neomorph-inset flex items-center justify-center text-[#6366f1] border-2 border-primary/20">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>local_shipping</span>
                    </div>
                    <span className="text-xs font-semibold text-[#6366f1] uppercase tracking-wider">Shipping</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-surface neomorph-raised flex items-center justify-center text-on-surface-variant">
                        <span className="material-symbols-outlined">payments</span>
                        </div>
                <span className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">Payment</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-surface neomorph-raised flex items-center justify-center text-on-surface-variant">
                        <span className="material-symbols-outlined">checklist</span>
                        </div>
                        <span className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">Review</span>
                        </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* <!-- Left Column: Forms --> */}
                <div className="lg:col-span-7 space-y-10">
                    <section className="bg-surface p-8 rounded-xl neomorph-raised">
                        <h2 className="text-2xl font-semibold text-on-surface mb-8 flex items-center gap-3">
                            <span className="material-symbols-outlined text-[#6366f1]">location_on</span>
                        Shipping Information
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-on-surface-variant ml-2">First Name</label>
                            <input className="w-full bg-surface border-none rounded-xl px-4 py-3 neomorph-inset focus:ring-2 focus:ring-primary/20 text-on-surface placeholder:text-outline-variant" placeholder="Julian" type="text"></input>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-on-surface-variant ml-2">Last Name</label>
                            <input className="w-full bg-surface border-none rounded-xl px-4 py-3 neomorph-inset focus:ring-2 focus:ring-primary/20 text-on-surface placeholder:text-outline-variant" placeholder="Sterling" type="text"></input>
                        </div>
                        <div className="md:col-span-2 space-y-2">
                            <label className="text-sm font-medium text-on-surface-variant ml-2">Street Address</label>
                            <input className="w-full bg-surface border-none rounded-xl px-4 py-3 neomorph-inset focus:ring-2 focus:ring-primary/20 text-on-surface placeholder:text-outline-variant" placeholder="124 Soft UI Terrace, Clay Valley" type="text"></input>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-on-surface-variant ml-2">City</label>
                            <input className="w-full bg-surface border-none rounded-xl px-4 py-3 neomorph-inset focus:ring-2 focus:ring-primary/20 text-on-surface placeholder:text-outline-variant" placeholder="San Francisco" type="text"></input>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-on-surface-variant ml-2">Postal Code</label>
                            <input className="w-full bg-surface border-none rounded-xl px-4 py-3 neomorph-inset focus:ring-2 focus:ring-primary/20 text-on-surface placeholder:text-outline-variant" placeholder="94103" type="text"></input>
                        </div>
                    </div>
                    </section>
                    <section className="bg-surface p-8 rounded-xl neomorph-raised">
                        <h2 className="text-2xl font-semibold text-on-surface mb-8 flex items-center gap-3">
                            <span className="material-symbols-outlined text-primary">account_balance_wallet</span>
                            Payment Method
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

<label className="cursor-pointer group relative">
<input checked="" className="sr-only peer" name="payment" type="radio"/>
<div className="bg-surface p-6 rounded-xl neomorph-raised flex flex-col items-center gap-4 border-2 border-transparent peer-checked:neomorph-inset peer-checked:border-primary/30 transition-all duration-300">
<span className="material-symbols-outlined text-3xl text-[#6366f1]">credit_card</span>
<span className="text-sm font-semibold">Credit Card</span>
</div>
</label>

<label className="cursor-pointer group relative">
<input className="sr-only peer" name="payment" type="radio"/>
<div className="bg-surface p-6 rounded-xl neomorph-raised flex flex-col items-center gap-4 border-2 border-transparent peer-checked:neomorph-inset peer-checked:border-primary/30 transition-all duration-300">
<span className="material-symbols-outlined text-3xl text-secondary">account_balance</span>
<span className="text-sm font-semibold">Bank Transfer</span>
</div>
</label>

<label className="cursor-pointer group relative">
<input className="sr-only peer" name="payment" type="radio"/>
<div className="bg-surface p-6 rounded-xl neomorph-raised flex flex-col items-center gap-4 border-2 border-transparent peer-checked:neomorph-inset peer-checked:border-primary/30 transition-all duration-300">
<span className="material-symbols-outlined text-3xl text-tertiary">contactless</span>
<span className="text-sm font-semibold">Apple Pay</span>
</div>
</label>
</div>
                    </section>
                    
 
                </div>
                {/* <!-- Right Column: Order Summary --> */}
                <div className="lg:col-span-5">
                    <div className="sticky top-32 space-y-8">
                         <section className="bg-surface p-8 rounded-xl neomorph-raised">
                  <h2 className="text-xl font-semibold mb-6">Order Review</h2>

                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-4 items-center p-3 neomorph-inset rounded-xl"
                      >
                        <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 neomorph-raised">
                            <img className="w-full h-full object-cover" src={item.images?.[0]} alt={item.name} />
                            </div>
                        <div className="flex-grow">
                          <h3 className="font-semibold">{item.name}</h3>
                          <p className="text-sm">
                            x{item.quantity || 1}
                          </p>
                          <p className="text-[#6366f1] font-bold">
                            ${item.price}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Summary */}
                  <div className="pt-6 border-t mt-6 space-y-3">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between">
                      <span>Shipping</span>
                      <span className="text-[#6366f1]">Free</span>
                    </div>

                    <div className="flex justify-between">
                      <span>Tax</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span className="text-[#6366f1]">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <button className="w-full mt-8 py-4 bg-[#6366f1] text-white rounded-xl flex items-center justify-center gap-2 hover:bg-[#4f46e5] transition-colors duration-300">
                    Place Order <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                </section>

                    </div>
                </div>
            </div>
            </div>
        )}
    </div>
    )
}

export default Checkout