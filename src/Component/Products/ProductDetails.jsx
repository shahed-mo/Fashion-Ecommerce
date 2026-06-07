import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom"
import {useDispatch} from "react-redux"
import {useState} from "react"
import { addToCart,addTOwishlist } from "../Slicer/CartSlicer";
import axios from "axios";
const ProductDetails = () => {
  const [selectImg,SetSelectImg]=useState(0)
  const dispatch = useDispatch();
  const {id}=useParams();
    const fetchProducts = async () => {
    const categories = [
      "mens-shirts",
      "mens-shoes",
      "mens-watches",
      "womens-dresses",
      "womens-shoes",
      "womens-bags",
      "womens-jewellery",
      "tops",
    ];
  
    const requests = categories.map((category) =>
      axios.get(`https://dummyjson.com/products/category/${category}`)
    );
  
    const response = await Promise.all(requests);
    const allProducts = response.flatMap((res) => res.data.products);
    return allProducts;
  };
  const {data}=useQuery({
    queryKey:["products"],
    queryFn:()=>fetchProducts(),
  })
  const product = data?.find(
  (item) => item.id === Number(id)
);
if (!product) {
  return <h2>Product not found</h2>;
}
console.log(product);

 return (
  <div className=" mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
      <div className="space-y-6">
        <div className="neomorph-raised rounded-xl p-4 aspect-square flex items-center justify-center overflow-hidden">
          <img src={product.images[selectImg]}className="w-full h-full object-cover rounded-lg shadow-sm" />
        </div>
        <div className="grid grid-cols-4 gap-4">
               {product.images.map((img,index)=>{
              return <div  key={index} className={`neomorph-inset rounded-lg p-2 aspect-square
                cursor-pointer hover:scale-105 transition-transform border-2
                ${selectImg === index ? "border-indigo-500": "border-transparent"}`}>
              <img src={img}
              onClick={()=>SetSelectImg(index)}
               className={'w-full h-full object-cover rounded-md'}/>
            </div>

            })}
            
        </div>
      </div>
      <div className="flex flex-col space-y-8">
        <div>
          <h1 className="text-4xl font-semibold text-on-surface tracking-tight mb-2">{product.title}</h1>
          <div className="flex items-center space-x-4">
            <div className="flex text-[#7c3aed] items-center">
              <span className="material-symbols-outlined text-lg" data-icon="star">star</span>
              <span className="font-bold">{product.rating}</span>
            </div>
            <span className="text-on-surface-variant text-sm font-medium">({product.reviews.length} Reviews)</span>
          </div>
        </div>
        <div className="text-3xl font-semibold text-[#6366f1]">${product.price}</div>
        <p className="text-on-surface-variant leading-relaxed">{product.description}</p>
        <div className="space-y-4">
          <span className="text-sm font-semibold uppercase tracking-wider text-secondary">Color: Midnight Indigo</span>
          <div className="flex space-x-4">
            <button className="w-10 h-10 rounded-full bg-primary-container neomorph-inset p-1 border-2 border-primary">
              <div className="w-full h-full rounded-full bg-primary"></div>
              </button>
              <button className="w-10 h-10 rounded-full neomorph-raised p-1">
                <div className="w-full h-full rounded-full bg-on-surface"></div>
                </button>
                <button className="w-10 h-10 rounded-full neomorph-raised p-1">
                  <div className="w-full h-full rounded-full bg-secondary"></div>
                  </button>
                  </div>
        </div>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-secondary">Select Size</span>
            <button className="text-xs text-[#6366f1] font-medium underline">AI Size Finder</button>
            </div>
            <div className="grid grid-cols-5 gap-3">
              <button className="neomorph-raised py-3 rounded-lg text-sm font-medium hover:text-[#6366f1]">XS</button>
              <button className="neomorph-raised py-3 rounded-lg text-sm font-medium hover:text-[#6366f1]">S</button>
              <button className="neomorph-inset py-3 rounded-lg text-sm font-semibold text-[#6366f1]">M</button>
              <button className="neomorph-raised py-3 rounded-lg text-sm font-medium hover:text-[#6366f1]">L</button>
              <button className="neomorph-raised py-3 rounded-lg text-sm font-medium hover:text-[#6366f1]">XL</button>
            </div>
        </div>
        <div className="flex space-x-4 pt-4">
          <button onClick={()=>dispatch(addToCart(product))} className="flex-1 neomorph-raised py-4 bg-surface text-[#6366f1] font-semibold rounded-xl flex items-center justify-center space-x-2 active:shadow-[inset_4px_4px_8px_rgba(0,0,0,0.06),inset_-4px_-4px_8px_rgba(255,255,255,0.5)] active:scale-95 transition-all">
            <span className="material-symbols-outlined" data-icon="shopping_bag">shopping_bag</span>
            <span>Add to Cart</span>
            </button>
             <button onClick={()=>dispatch(addTOwishlist(product))} className="w-16 neomorph-raised py-4 bg-surface text-secondary-fixed-dim
           rounded-xl flex items-center justify-center active:shadow-[inset_4px_4px_8px_rgba(0,0,0,0.06),inset_-4px_-4px_8px_rgba(255,255,255,0.5)] active:scale-95 transition-all">
            <span className="material-symbols-outlined" data-icon="favorite">favorite</span>
          </button>
        </div>
        <div className="neomorph-inset p-6 rounded-xl space-y-4">
          <div className="flex items-start space-x-4">
            <span className="material-symbols-outlined text-[#6366f1]" data-icon="temp_preferences_custom">temp_preferences_custom</span>
            <div>
              <h4 className="text-sm font-semibold text-on-surface">Adaptive Thermal Control</h4>
              <p className="text-xs text-on-surface-variant">Maintains optimal body temperature from -10°C to 20°C.</p>
              </div>
              </div>
              <div className="flex items-start space-x-4">
                <span className="material-symbols-outlined text-[#6366f1]" data-icon="water_drop">water_drop</span>
                <div>
                  <h4 className="text-sm font-semibold text-on-surface">Hydrophobic Nano-Coating</h4>
                  <p className="text-xs text-on-surface-variant">Instant water shedding and dirt resistance.</p>
                  </div>
                  </div>
                  </div>
      </div>
    </div>
    <div className="mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-2xl font-semibold text-on-surface">Product Insights</h2>
            <div className="neomorph-raised p-8 rounded-2xl space-y-6">
              <p className="text-on-surface-variant leading-relaxed">The Smart Tech Parka V2 is not just a garment; it's
                 a wearable piece of technology. Crafted from our proprietary Graphene-infused Silk Blend, this parka offers
                  unparalleled strength and thermal conductivity while remaining incredibly lightweight. Our AI-driven design
                   ensures that every seam serves a purpose, from enhancing range of motion to housing 
                   discreet connectivity ports.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-[#6366f1]">Biometric Integration</h4>
                  <p className="text-sm text-on-surface-variant">Syncs with the Silk AI app to track heart rate and respiratory patterns via non-invasive fabric sensors.</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-[#6366f1]">Sustainably Engineered</h4>
                  <p className="text-sm text-on-surface-variant">Made from 85% recycled marine plastics and lab-grown bio-silk. 100% biodegradable at end of life.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-8">
<h2 className="text-2xl font-semibold text-on-surface">Technical Specs</h2>
<div className="neomorph-inset p-8 rounded-2xl space-y-4">
<div className="flex justify-between py-2 border-b border-outline-variant">
<span className="text-on-surface-variant text-sm">Material</span>
<span className="text-on-surface text-sm font-semibold">Graphene Bio-Silk</span>
</div>
<div className="flex justify-between py-2 border-b border-outline-variant">
<span className="text-on-surface-variant text-sm">Weight</span>
<span className="text-on-surface text-sm font-semibold">{product.weight}g</span>
</div>
<div className="flex justify-between py-2 border-b border-outline-variant">
<span className="text-on-surface-variant text-sm">Battery Life</span>
<span className="text-on-surface text-sm font-semibold">48 Hours</span>
</div>
<div className="flex justify-between py-2 border-b border-outline-variant">
<span className="text-on-surface-variant text-sm">Waterproofing</span>
<span className="text-on-surface text-sm font-semibold">20,000mm</span>
</div>
<div className="flex justify-between py-2">
<span className="text-on-surface-variant text-sm">Connectivity</span>
<span className="text-on-surface text-sm font-semibold">Bluetooth 6.0 / NFC</span>
</div>
</div>
</div>
        </div>
    </div>
  </div>
);
}

export default ProductDetails