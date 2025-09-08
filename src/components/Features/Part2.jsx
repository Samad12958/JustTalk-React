
// export default function Part2(){

//     const imageSection =[

//         {image :"https://justtawk.com/images/features-img-07.png", heading:"Flexibility", para:"Scale up or down effortlessly with our no-commitment plans."},
//         {image :"https://justtawk.com/images/features-img-08.png", heading:"Reliability", para:"Stay connected 24/7 with seamless call handling and automation."},
//         {image :"https://justtawk.com/images/features-img-09.png", heading:"Efficiency", para:"Reduce wait times and streamline communication with customers."},
//     ]

//     return <div className="bg-[#F7F6E7] w-full flex flex-col justify-center itens-center "> 
       
//        <div className="heading w-full flex flex-col gap-3 justify-center items-center text-center">

//         <h1 className="tex-3xl font-semibold ">3 Simple Reasons To Trust JustTawk</h1>
//         <p>Have questions or need assistance? We’re here to help! Reach out to us for customer support, <br />
// partnership opportunities, or any inquiries about our services. <br />
// Our team is available 24/7 to ensure you get the best experience with Just Tawk.</p>
//        </div>


//        <div className="image-section w-full flex gap-4 justify-center items-center flex-wrap">

//            {imageSection.map((s,idx)=>{
//               return <div className="card w-[400px] h-[300px] rounded-2xl">
//                 <div className="image">
//                     <img src={s.image} alt={s.heading} />
//                 </div>

//                 <h2>{s.heading}</h2>
//                 <p>{s.para}</p>
//            </div>
//            })
//            }
//         </div> 


//     </div>
// }


import { useRegion } from "../../context/RegionContext";

/* --------------------------------------------------
   INDIA  –  3  cards
-------------------------------------------------- */
const indiaCards = [
  {
    image: "https://justtawk.com/images/features-img-07.png",
    heading: "Flexibility",
    para: "Scale up or down effortlessly with our no-commitment plans.",
  },
  {
    image: "https://justtawk.com/images/features-img-08.png",
    heading: "Reliability",
    para: "Stay connected 24/7 with seamless call handling and automation.",
  },
  {
    image: "https://justtawk.com/images/features-img-09.png",
    heading: "Efficiency",
    para: "Reduce wait times and streamline communication with customers.",
  },
];

/* --------------------------------------------------
   UAE  –  3  cards  (same icons, AED copy)
-------------------------------------------------- */
const uaeCards = [
  {
    image: "https://justtawk.com/images/features-img-07.png",
    heading: "Flexibility",
    para: "Scale up or down effortlessly with our no-commitment plans.",
  },
  {
    image: "https://justtawk.com/images/features-img-08.png",
    heading: "Reliability",
    para: "Stay connected 24/7 with seamless call handling and automation.",
  },
  {
    image: "https://justtawk.com/images/features-img-09.png",
    heading: "Efficiency",
    para: "Reduce wait times and streamline communication with customers.",
  },
];

export default function Part2() {
  const { region } = useRegion();
  const cards = region === "india" ? indiaCards : uaeCards;

  return (
    <section className="bg-[#F7F6E7] w-full px-4 py-16 sm:py-20">
      {/* ----------  HEADING  ---------- */}
      <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16">
        <h2 className="text-3xl md:text-4xl font-semibold text-[#332C5C]">
          3 Simple Reasons To Trust JustTawk
        </h2>
        <p className="mt-4 text-gray-700 max-w-2xl mx-auto">
          Have questions or need assistance? We’re here to help! Reach out to us for customer support,
          partnership opportunities, or any inquiries about our services. Our team is available 24/7 to
          ensure you get the best experience with Just Tawk.
        </p>
      </div>

      {/* ----------  CARDS  ---------- */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {cards.map((c, idx) => (
          <div
            key={idx}
            className="card bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 flex flex-col items-center text-center"
          >
            <div className="image w-24 h-24 mb-4 flex items-center justify-center">
              <img
                src={c.image}
                alt={c.heading}
                className="w-full h-full object-contain"
              />
            </div>

            <h3 className="text-xl font-bold text-[#332C5C] mb-2">
              {c.heading}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {c.para}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}