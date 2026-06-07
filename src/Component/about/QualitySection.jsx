import QualityCards from "./QualityCards"
import designImg from '../../assets/designImg.png' 
import cut from "../../assets/cut.png"
import inventoryImg from "../../assets/inventoryImg.png"
const QualitySection = () => {


    const cards=[
        {id:1,
        iconNAme:"auto_awesome",
        title:"Design legacy",
        Par:"We draw inspiration for our designs from classic, time-honored schools, adding contemporary touches that make each piece a masterpiece that transcends the boundaries of time.",
        img:designImg
        },
        {id:2,
        iconNAme:"content_cut",
        title:"Accuracy of implementation",
        Par:"Each piece is crafted by the most skilled artisans, with attention to the finest details in cutting and sewing to ensure a perfect look and unparalleled comfort.",
        img:cut
        },
        {id:3,
        iconNAme:"inventory_2",
        title:"Sustainable raw materials",
        Par:'We select the finest types of leather and natural fabrics that become more beautiful over time, while adhering to responsible sourcing practices that respect the environment.',
        img:inventoryImg
        },
    ]



  return (
    <section className="py-24 px-8">
        <div className=" mx-auto">
            <h2 className="text-4xl font-headline font-bold text-center text-on-surface mb-16">Craftsmanship and quality</h2>
            <div className="grid md:grid-cols-3 gap-8">
                {cards.map((c)=>{
                    return <QualityCards key={c.id} iconNAme={c.iconNAme} par={c.Par} title={c.title} img={c.img}/>
                })}
            </div>
        </div>
    </section>
  )
}

export default QualitySection
