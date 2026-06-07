
const CategoriesCard = ({ imgSrc, categoryName, text }) => {
  return (
    <div className="group relative overflow-hidden rounded-3xl neomorph-raised p-6 h-[400px] 
     shadow-[0_8px_32px_0_rgba(31,38,133,0.2)]  flex flex-col justify-end">
        <img src={imgSrc} className="absolute inset-0 w-full
         h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"/>
         <div className="relative z-10 bg-surface/40 backdrop-blur-md p-6 rounded-2xl neomorph-raised">
         <h3 className="text-2xl font-bold text-on-surface">{categoryName}</h3>
         <p className="text-sm text-on-surface-variant mb-4">{text}</p>
         <button className="w-full py-3 rounded-xl neomorph-raised bg-surface text-[#6366f1] font-medium hover:neomorph-inset transition-all">Shop Now</button>

         </div>
    </div>
  )
}

export default CategoriesCard