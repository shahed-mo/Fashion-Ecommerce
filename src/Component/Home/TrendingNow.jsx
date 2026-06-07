import ProductCard from "./ProductCard"
import p1 from "../../assets/product1.png"
import p2 from "../../assets/product2.png"
import p3 from "../../assets/product3.png"
import p4 from "../../assets/product4.png"
import { Link } from "react-router-dom"
const TrendingNow = () => {
  const Cards = [
    {
      id:1,img:p1,header:"Neural Knit Sweater",Ptext:"Adaptive Fit Technology",Price:"$189"
    },
    {
      id:2,img:p2,header:"Algorithm Blazer",Ptext:"Custom Tailored feel",Price:"$245"
    },
    {
      id:3,img:p3,header:"Data Boots",Ptext:"Sustainably Sourced",Price:"$310"
    },
     {
      id:3,img:p4,header:"Echo Tote",Ptext:"Modular Interior",Price:"$165"
    },
  ]
  return (
    <section className="space-y-12 py-12 px-5 md:px-8">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold text-on-surface">Trending Now</h2>
          <p className="text-on-surface-variant">Real-time analysis of global fashion movements.</p>
        </div>
         <button className="px-6 py-2 rounded-xl bg-surface shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]
        text-[#6200EE] font-medium active:shadow-[inset_4px_4px_8px_rgba(0,0,0,0.06),inset_-4px_-4px_8px_rgba(255,255,255,0.5)]
        active:scale-95 transition-all">
          <Link to="/products" className="link">View All</Link>
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {Cards.map((card) => (
          <ProductCard
            key={card.id}
            Pimg={card.img}
            header={card.header}
            Ptext={card.Ptext}
            Price={card.Price}
            id={card.id}
          />
        ))}
      </div>
    </section>
  )
}

export default TrendingNow
