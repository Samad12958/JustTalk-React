
import Card from "../Card";

export default function Section2() {

    const cards = [
        { image: "https://justtawk.com/images/solution-01.png", heading: "After-Office Hours & 24/7 Support", para: "Never miss a customer query, even outside business hours." },
        { image: "https://justtawk.com/images/solution-02.png", heading: "Festival & High-Demand Seasons", para: "Handle sudden surges without hiring extra staff." },
        { image: "https://justtawk.com/images/solution-03.png", heading: "Cost-Effective Alternative to Hiring", para: "Save on overhead costs with trained professionals." },

    ];



    return <div  className="relative bg-[#FEFFFF] w-full flex justify-center items-center ">
        <div className="heading w-full mx-auto text-center flex flex-col justify-center items-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold">Inbound Communication: <br />
                The Heart of Customer Support</h2>
            <p className="text-md mt-3">Managing incoming customer queries effectively is the key to delivering exceptional support. Just Tawk ensures that every <br />
                inbound call, message, or query is handled promptly, reducing wait times and improving customer satisfaction.</p>
            <h4 className="text-md md:text-xxl font-semibold">How Just Tawk Solves Your Inbound Communication Challenges:</h4>



          {/* CARDS */}
               <div className="w-full mt-[5%] flex gap-8 justify-center items-center flex-wrap">
                 {cards.map((card, index) => (
                    <Card key={index} {...card} />
                 ))}
               </div>  



        </div>
    </div>
}