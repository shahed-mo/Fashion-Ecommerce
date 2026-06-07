import { useDispatch } from "react-redux";
import { addToCart } from "../Slicer/CartSlicer";
const ProductCard = ({ id, Pimg, header, Ptext, Price }) => {
      const dispatch = useDispatch();
  return (
    <div
      className="p-4 rounded-3xl bg-surface group
      shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]
      hover:-translate-y-2 transition-all duration-500"
    >

      <div className="aspect-square rounded-2xl overflow-hidden mb-6 shadow-[inset_4px_4px_8px_rgba(0,0,0,0.06),inset_-4px_-4px_8px_rgba(255,255,255,0.5)]">

        <img
          src={Pimg}
          alt={header}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

      </div>

      <div className="flex justify-between items-start mb-2">

        <div>
          <h4 className="font-semibold text-on-surface">
            {header}
          </h4>

          <p className="text-xs text-on-surface-variant">
            {Ptext}
          </p>
        </div>

        <span className="text-[#6366f1] font-bold">
          {Price}
        </span>

      </div>

      <button onClick={()=>dispatch(addToCart({id,Pimg, header, Ptext, Price}))}
        className="w-full mt-4 py-2 rounded-xl bg-surface text-sm font-medium
        hover:text-primary transition-all flex items-center justify-center gap-2
        shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]
        active:scale-95"
      >

        <span className="material-symbols-outlined text-lg">
          add_shopping_cart
        </span>

        Add to Cart

      </button>
    </div>
  );
};

export default ProductCard;