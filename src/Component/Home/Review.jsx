import T1 from "../../assets/T1.png"
import T2 from "../../assets/T2.png"
import T3 from "../../assets/T3.png"
import TestimonialsCard from "./TestimonialsCard"

const Review = () => {
    const cards=[
        {id:1,img:T1,name:"Sarah Jenkins",title:'Creative Director',paragraph:"Silk has completely changed how I shop. The AI recommendations are so accurate, it feels like I have a personal stylist on speed dial."},
        {id:2,img:T2,name:"Marcus Thorne",title:'Tech Entrepreneur',paragraph:"The fit algorithm is phenomenal. Every piece I've ordered fits like it was bespoke. This is the future of fashion commerce."},
        {id:3,img:T3,name:"Elena Rodriguez",title:'Global Nomad',paragraph:"As someone who travels constantly, the event-curation feature is a lifesaver. It packs my digital suitcase perfectly for every city."},
    ]
  return (
    <section className='space-y-12 py-12 px-5 md:px-8'>
        <h2 className="text-3xl font-bold text-on-surface text-center">Loved by Trendsetters</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {cards.map((card) => (
                <TestimonialsCard 
                    key={card.id} 
                    img={card.img} 
                    name={card.name} 
                    title={card.title} 
                    paragraph={card.paragraph} 
                />
            ))}
        </div>

    </section>
  )
}

export default Review