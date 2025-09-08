
import Card from "../Card";

export default function Section3() {

    const cards = [
        { image: "https://justtawk.com/images/solution-06.png", heading: "Inbound Call Management", para: "Manage all incoming calls efficiently through a centralized platform." },
        { image: "https://justtawk.com/images/solution-07.png", heading: "Omnichannel Support", para: "Engage customers across multiple communication platforms." },
        { image: "https://justtawk.com/images/solution-08.png", heading: "IVR Automation", para: "Automate call routing and customer interactions for faster resolutions." },
        { image: "https://justtawk.com/images/solution-09.png", heading: "Chatbot & AI Integration", para: "Provide instant responses to customer inquiries, reducing wait times." },

    ];



    return <div  className="relative bg-[#FEFFFF] w-full flex justify-center items-center ">
        <div className="heading w-full mx-auto text-center flex flex-col justify-center items-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold">Key Features of Inbound Communication:</h2>
           

          {/* CARDS */}
               <div className="w-full mt-[5%] flex gap-8 justify-center items-center flex-wrap">
                 {cards.map((card, index) => (
                    <Card key={index} {...card} />
                 ))}
               </div>  



        </div>
    </div>
}