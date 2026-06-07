import axios from 'axios'
import {useQuery} from '@tanstack/react-query'
import {useDispatch} from 'react-redux'
import { useState,useEffect } from 'react'
import {addToCart,addTOwishlist} from '../Slicer/CartSlicer'
import { Link } from 'react-router-dom'
const ProductCards = ({ setProductsCount,SelectedCategory,selectedPrice,selectedColor,sortBy }) => {
    const dispatch = useDispatch();
    const [page,setPage] = useState(0)
    const [pId,setPId] = useState(null)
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
  const {data,error,isError,isPending}=useQuery({
        queryKey:["products", page],
        queryFn:()=>fetchProducts(page),
        placeholderData:(prev)=>prev
    })


const filterProducts =data?.filter((product)=>{
    const categoryMatch=SelectedCategory==="All"||product.category===SelectedCategory;
    const priceMatch = product.price<=selectedPrice;
    const colorMatch = selectedColor ? product.color === selectedColor : true;
    return categoryMatch && priceMatch && colorMatch;
})
const sortProducts=[...(filterProducts||[])];
if(sortBy==="Price: Low to High"){
    sortProducts.sort((a,b)=>a.price-b.price);
}
else if(sortBy==="Price: High to Low"){
    sortProducts.sort((a,b)=>b.price-a.price);
}
else if(sortBy==="Best Rating"){
    sortProducts.sort((a,b)=>b.rating-a.rating);
}
  const itemsPerPage = 6;

  const totalPages = Math.ceil(
    (filterProducts?.length || 0) / itemsPerPage
  );

  const PageNumber = Array.from(
    { length: totalPages },
    (_, i) => i
  );

  const start = page * itemsPerPage;
  const end = start + itemsPerPage;

  const paginatedData =
    sortProducts?.slice(start, end);


 useEffect(() => {
    if (filterProducts) {
      setProductsCount(filterProducts.length);
    }
  }, [filterProducts, setProductsCount]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {isPending?(
            <p className="text-lg font-medium text-on-surface-variant">Loading...</p>
        ):isError?(
            <div className="text-lg font-medium text-red-500">{error.message}</div>
        ):(paginatedData?.map((product)=>{
            return (<div key={product.id} className="neomorph-raised p-4 rounded-2xl group p-4 rounded-3xl bg-surface group
      shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]
      hover:-translate-y-2 transition-all duration-500
     transition-transform hover:-translate-y-1">
        <div className="relative aspect-[4/5] rounded-xl overflow-hidden mb-6 shadow-[inset_4px_4px_8px_rgba(0,0,0,0.06),inset_-4px_-4px_8px_rgba(255,255,255,0.5)] ">
        <Link to={`/products/${product.id}`}><img src={product?.images?.[0]}alt={product?.title} className="w-full h-full object-cover"/></Link>
          <button onClick={() => dispatch(addTOwishlist(product))} className="absolute top-4 right-4 neomorph-raised bg-surface/80 backdrop-blur-md p-2 rounded-full text-on-surface-variant hover:text-[#6366f1] transition-colors">
          <span className="material-symbols-outlined text-xl ">favorite</span>
          </button>
          <div className="absolute bottom-4 left-4">
            </div>
        </div>
        <div className="px-2 space-y-2">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-xs text-tertiary text-[#6366f1] font-semibold uppercase tracking-widest">{product?.brand}</p>
                    <h3 className="font-medium text-lg">{product?.title}</h3>
                </div>
                <p className="font-bold text-lg text-[#6366f1]">${product?.price}</p>
            </div>
            <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm text-[#fbbf24]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="text-sm font-medium">{product?.rating}</span>
                <span className="text-xs text-on-surface-variant ml-1">({product?.reviews?.length})</span>
            </div>
            <button onClick={()=>{
                dispatch(addToCart(product));
                 setPId(pId === product.id ? null : product.id)
            }}
            className={` w-full bg-surface mt-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:text-primary
                ${pId===product.id ? "neomorph-inset scale-95" : "neomorph-raised"}`}>
                    Add to Bag
            </button>
        </div>
        </div>
        
        )
       }
       
    ))
    
    }
        <div className="flex  gap-3  justify-center items-center align-middle relative pages">
            <div className=" flex justify-center items-center gap-4 pt-12 ">
        <button onClick={()=> setPage((prev)=>Math.max(0,prev-1))} className="flex neomorph-raised px-3 py-2 rounded-xl text-on-surface-variant
         hover:text-primary active:neomorph-inset transition-all disabled:opacity-50">
        <span className="material-symbols-outlined">chevron_left</span>
        </button>
        <div className="flex gap-3 numbers ">
        {PageNumber.map((num)=>{
            return <button key={num} onClick={()=> setPage(num)} className={`w-8 h-8 rounded-full text-sm font-medium transition-all
             ${page===num? "bg-[#6366f1] text-white neomorph-inset" : "bg-surface text-on-surface-variant neomorph-raised hover:bg-surface/80"}`}>
                {num+1}
            </button>
        })
        }
</div>

        <button disabled={page>=PageNumber.length-1} onClick={()=> setPage((prev)=>prev+1)} className=" flex neomorph-raised py-2 px-3 rounded-lg text-on-surface-variant
         hover:text-primary active:neomorph-inset transition-all">
        <span className="material-symbols-outlined">chevron_right</span>
        </button>
    </div>
        </div>
     </div>
  )
}

export default ProductCards