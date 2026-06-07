import Wommen from "../../assets/Women.png"
import Men from "../../assets/men.png"
import Accessories from "../../assets/catergories.png"
import CategoriesCard from "./CategoriesCard"
const CuratedCategories = () => {
    const categories = [
        {id:1,name:'Women',img:Wommen,text:"Elegance meets intelligence."},
        {id:2,name:'Men',img:Men,text:"Structured for the modern leader."},
        {id:3,name:'Accessories',img:Accessories,text:"The final touch, perfected."},
    ]
  return (
    <section className="space-y-12 py-12 px-5 md:px-8">
        <div className="text-center space-y-4">
            <h2 className="text-3xl font-semibold text-on-surface">Curated Categories</h2>
            <p className="text-on-surface-variant">Precision engineered for every dimension of your life.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((cat)=>{
                 return <CategoriesCard key={cat.id} imgSrc={cat.img} categoryName={cat.name} text={cat.text}/>
            })}

        </div>
    </section>
  )
}

export default CuratedCategories