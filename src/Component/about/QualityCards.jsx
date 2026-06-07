
const QualityCards = ({iconNAme,title,par,img}) => {
  return (
<div className="neomorph-raised p-8 rounded-[2rem] flex flex-col h-full group">
<div className="neomorph-inset w-16 h-16 rounded-2xl flex items-center justify-center mb-8 text-[#6366f1]">
<span className="material-symbols-outlined text-3xl" data-icon="auto_awesome">{iconNAme}</span>
</div>
<h3 className="text-2xl font-bold text-on-surface mb-4">{title}</h3>
<p className="text-on-surface-variant mb-8 flex-grow">{par}</p>
<div className="rounded-xl overflow-hidden h-40 neomorph-inset">
<img className="w-full h-full object-cover opacity-80
 group-hover:scale-110 transition-transform duration-500"
 src={img}
 />
</div>
</div>
  )
}

export default QualityCards