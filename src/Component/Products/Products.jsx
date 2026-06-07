import {useState} from 'react'
import ProductCards from './ProductCards'
const Products = () => {
  const [productsCount, setProductsCount] = useState(0);
  const [price,setPrice]=useState(250)
  const [SelectedCategory,SetSelectedCategory]=useState('All');
  const [sortby,setSortBy]=useState("Newest Arrivals");
  const [color,setColor]=useState(null);

  const categories=[
    "All",
    "mens-shirts",
    "mens-shoes",
    "mens-watches",
    "womens-dresses",
    "womens-shoes",
    "womens-bags",
    "womens-jewellery",
    "tops",
  ]
  const colors=[
    "#2e3040",
    "#ffffff",
    "#a5b4fc",
    "#c4b5fd",
    "#f87171",
  ]
  
   

  return (
    <main className="max-w-7xl mx-auto px-8 py-12 flex flex-col md:flex-row gap-12">
      {/* filter sidebar */}
      <aside className="w-full md:w-64 space-y-8">
        <div className="p-6 rounded-3xl bg-surface space-y-8
        shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-lg">Filters</h2>
            <span className="material-symbols-outlined text-[#6366f1]">tune</span>
          </div>
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-on-surface-variant uppercase tracking-wider">Category</h3>
            <div className="space-y-2">
            {categories.map((category)=>{
              return  <label
                  key={category}
                  className="flex items-center gap-3 cursor-pointer group"
                >

                  {/* Checkbox */}
                  <div
                    onClick={() => SetSelectedCategory(category)}
                    className={`w-5 h-5 rounded flex items-center justify-center transition-all
                      
                      ${
                        SelectedCategory === category
                          ? "shadow-[inset_4px_4px_8px_rgba(0,0,0,0.08),inset_-4px_-4px_8px_rgba(255,255,255,0.9)]"
                          : "shadow-[6px_6px_12px_rgba(0,0,0,0.08),-6px_-6px_12px_rgba(255,255,255,1)]"
                      }
                    `}
                  >

                    {SelectedCategory === category && (

                      <span className="material-symbols-outlined text-[#6366f1] text-sm">
                        check
                      </span>

                    )}

                  </div>

                  {/* Text */}
                  <span className="capitalize text-sm text-on-surface-variant group-hover:text-[#6366f1] transition-colors">

                    {category}

                  </span>

                </label>
            })}
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-on-surface-variant uppercase tracking-wider">Price Range</h3>
            <div className="px-2">
              <input
              type="range"
               min="20"
               max="50"
              value={price}
              onChange={(e)=>setPrice(e.target.value)}
                className="w-full accent-[#6366f1] h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between mt-4 text-xs font-medium text-on-surface-variant">
                <span>$20</span>
                <span>${price}</span>
                </div>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-on-surface-variant uppercase tracking-wider">Colors</h3>
            <div className="flex flex-wrap gap-3">
              {colors.map((c)=>{
                return <button key={c} className={`w-7 h-7 rounded-full transition-all duration-300
                shadow-[6px_6px_12px_rgba(0,0,0,0.08),-6px_-6px_12px_rgba(255,255,255,1)]
                ${color===c? "ring-2 ring-[#6366f1] scale-110 border-2 border-white"
                  : "border-2 border-transparent"}
                `}
                 style={{ backgroundColor: c }} onClick={() => setColor(c)}></button>
              })}
            </div>
            </div>
            </div>
      
      </aside>
      <section className='flex-1 space-y-8'>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <h1 className="text-2xl font-semibold tracking-tight">Luxury Collections <span className="text-on-surface-variant font-normal text-lg ml-2">({productsCount})</span></h1>
          <div className="flex items-center gap-4 w-full md:w-auto ">
            <div className="flex neomorph-raised p-1 rounded-xl bg-surface shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]">
              <button className="p-2 text-inverse-surface  rounded-lg active:neomorph-inset" >
                <span className="material-symbols-outlined">grid_view</span>
              </button>
              <button className="p-2 text-inverse-surface rounded-lg active:neomorph-inset" >
                <span className="material-symbols-outlined">view_list</span>
              </button>
            </div>
            <div className="flex-1 md:flex-none relative gap-2">
              <select value={sortby} onChange={(e)=>setSortBy(e.target.value)} className="w-full bg-surface neomorph-raised border-none
              outline-none rounded-md px-4 py-2.5 text-center appearance-none relative
               text-sm cursor-pointer text-on-surface shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]">
                <option>Newest Arrivals</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Best Rating</option>
                </select>
                  <span className="material-symbols-outlined absolute right-1 top-5 -translate-y-1/2 text-gray-500 pointer-events-none">
                  expand_more
                  </span>
            </div>
            
          </div>
        </div>
       <ProductCards setProductsCount={setProductsCount}
        selectedPrice={price}
         selectedColor={color}
          SelectedCategory={SelectedCategory}
          sortBy={sortby}
          />
      </section>
    </main>
  )
}

export default Products