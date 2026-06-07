import { useSelector, useDispatch } from "react-redux";
import { addToCart,removeFromWishlist } from "../Slicer/CartSlicer";
import { Link } from "react-router-dom";

const Wishlist = () => {
  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    (state) => state.cart?.wishlistItems || []
  );

  return (
    <div className="space-y-6 p-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-on-surface mb-2">
            My Wishlist
          </h1>
          <p className="text-on-surface-variant">
            <span className="font-semibold text-[#6366f1]">{wishlistItems.length}</span> items curated for your personal style journey.
          </p>
        </div>

        <button className="neomorph-raised px-5 py-2 hover:neomorph-active transition
         rounded-xl flex items-center gap-2 text-[#6366f1] font-semibold">
          <span className="material-symbols-outlined">share</span>
          Share Wishlist
        </button>
      </header>

      {/* Empty State */}
      {wishlistItems.length === 0 ? (
        <p className="text-lg font-medium text-on-surface-variant">
          Your wishlist is empty.
        </p>
      ) : (
        /* Grid */
        <>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistItems.map((item) => (
            <div
              key={item.id}
              className="neomorph-raised bg-surface rounded-xl p-3 flex flex-col group"
            >
              {/* Image */}
              <div className="relative w-full aspect-square mb-4 rounded-lg overflow-hidden neomorph-inset">
                <img
                  src={item.images?.[0]}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Delete */}
                <button onClick={()=>dispatch(removeFromWishlist(item.id))}
                  className="absolute top-2 right-2 bg-surface p-2 rounded-lg text-error
                  hover:text-[green] transition"
                >
                  <span className="material-symbols-outlined">delete</span>
                </button>
              </div>

              {/* Info */}
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-sm font-semibold text-on-surface">
                    {item.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant">
                    {item.brand}
                  </p>
                </div>

                <span className="text-sm font-bold text-[#6366f1]">
                  ${Number(item.price || 0).toFixed(2)}
                </span>
              </div>

              {/* Add to Cart */}
              <button
                onClick={() => dispatch(addToCart(item))}
                className="w-full py-2 rounded-xl neomorph-raised text-sm font-semibold text-tertiary flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">
                  shopping_bag
                </span>
                Add to Cart
              </button>
            </div>
          ))}
          <div className="neomorph-inset rounded-xl p-6 flex flex-col items-center justify-center text-center
           border-2 border-dashed border-outline-variant/30">
            <div className="neomorph-raised w-20 h-20 rounded-full flex items-center justify-center mb-6 text-[#6366f1]">
                <span className="material-symbols-outlined text-4xl">add</span>
            </div>
            <h3 className="text-lg font-semibold text-on-surface mb-2">Find More Styles</h3>
            <p className="text-sm text-on-surface-variant mb-6">Let our AI Stylist recommend items based on your favorites.</p>
            <Link to="/products" className="neomorph-raised px-8 py-3 rounded-xl font-semibold text-[#6366f1] neomorph-active">
                Explore Trends
            </Link>
          </div>
        </div>
          <section className="mt-20 neomorph-raised rounded-2xl overflow-hidden flex flex-col md:flex-row bg-surface">
        <div className="md:w-1/2 p-10 flex flex-col justify-center">
        <span className="text-[#7c3aed] font-semibold mb-2 uppercase tracking-widest text-xs">AI Stylist Tip</span>
        <h2 className="text-3xl font-semibold text-on-surface mb-4">Completing Your Look</h2>
        <p className="text-on-surface-variant mb-8 leading-relaxed">Based on your wishlist, we recommend adding a pair of minimalist accessories to balance your structured choices. Our AI suggests silver-toned jewelry for your current selection.</p>
        <div className="flex gap-4">
            <button className="neomorph-raised px-6 py-3 rounded-xl font-semibold text-on-surface neomorph-active">View Accessories</button>
            </div>
            </div>
            <div className="md:w-1/2 h-64 md:h-auto neomorph-inset">
            <img alt="Suggestions" className="w-full h-full object-cover opacity-80" data-alt="A curated collection of elegant silver jewelry including rings and a delicate bracelet, arranged artfully on a smooth grey surface. The lighting is soft and reflective, highlighting the metallic sheen. The composition is modern and artistic, reinforcing the premium aesthetic of the fashion store." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYc8i1_USWny8jrhdIwBM_qI_87B1O6ZWWs5vi_WWb9WqkAha21urBeld57z8BaTAwN2_-GCPV-wXVY4KuNJpG_hzVGizUfdC0X_ms8LeK-hIF3O2uXh_IsJF1kweAZ8L2DFXo0gnAWLIx6Iulat5L-W0j8QRQA2K7iig_D6NSqq4dHniJUuNUhPPG6tFHvcSMydbMQckS_Ncf9U_fMIVdeEdgnoyEyIm0Yr2OqcdwULyh_birvcFpdTvYYqZBxdkVeGj2Ge2IcwY"/>
            </div>
    </section>
   </> 
      )}
    
    </div>
  );
};

export default Wishlist;