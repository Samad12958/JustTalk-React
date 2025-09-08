
// import PricingCard from "../components/Pricing/PricingCard";
// import { pricingPlansForIndia } from "../data/pricingDataIndia";
// import { pricingPlansForUae } from "../data/pricingDataUae";
// import CustomAccordion from "../components/Commans/CustomAccordian"
// import { useRegion } from  "../context/RegionContext"




// export default function Pricing() {

//   const {region} = useRegion()

//   const items = [
//   {
//     title: region === "india" ? "Affordable at just ₹4,999 / month": "Affordable at just AED 499 / month",
//     content:
//       "Agents are assigned immediately after receiving the required information, so you can start\n" +
//       "handling customer queries right away.\n" 
//   },
//   {
//     title: "Need help Setting Up ?",
//     content:
//       "Agents are assigned immediately after receiving the required information, so you can start\n" +
//       "handling customer queries right away.\n" 
//   },
//   {
//     title: "How Can I download Reports ?",
//      content:
//       "Agents are assigned immediately after receiving the required information, so you can start\n" +
//       "handling customer queries right away.\n" 
//   },
//   {
//     title: "Is my data safe with JustTalk ?",
//      content:
//       "Agents are assigned immediately after receiving the required information, so you can start\n" +
//       "handling customer queries right away.\n" 
//   },
// ];





//   return (
//     <section className="py-16 w-full flex flex-col gap-10">
//       <div className="container  px-4 w-full flex flex-col  justify-center items-center py-10">
//         <div className="text-center mb-12 flex flex-col gap-3 justify-center ">
//           <h1 className="text-4xl font-bold text-gray-900">Justtawk Pricing Plans</h1>
//           <p className="text-lg text-gray-600 mt-4">
//             Get the calling plan that's right for you
//             <br />
//             Choose the minutes, data, and features you need from the options below.
//           </p>
//         </div>
        
    
//         <div className=" w-full mt-5 rounded-2xl flex justify-center gap-5 flex-wrap ">
//           {pricingPlansForIndia.map((plan) => (
//             <PricingCard key={plan.id} plan={plan} />
//           ))}
//         </div>


//       </div>
      

//        <div className="section-2 w-full flex flex-col justify-center items-center gap-4 bg-[#F4F4E4] ">

//          <div className="heading w-full flex flex-col py-6 gap-2 justify-center items-center ">
//         <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
//         <p className="text-xl">Find Clear and Detailed Answers to All Your Questions Here</p>
//       </div>


//        <div className="accordian-section w-[50%] py-6 flex flex-col gap-3 justify-center items-center">
//          <CustomAccordion items={items} />
//          <button className="bg-[#EC8D36] rounded-2xl px-5 py-2 text-white">Free Demo</button>
//        </div>


//        </div>
       

      
//     </section>
//   );
// }




import PricingCard from "../components/Pricing/PricingCard";
import CustomAccordion from "../components/Commans/CustomAccordian";
import { pricingPlansForIndia } from "../data/pricingDataIndia";
import { pricingPlansForUae } from "../data/pricingDataUae";
import { useRegion } from "../context/RegionContext";

/* ----------  region-aware data  ---------- */
const accordionIndia = [
  { title: "Affordable at just ₹4,999 / month", content: "Agents are assigned immediately after receiving the required information, so you can start handling customer queries right away." },
  { title: "Need help Setting Up ?", content: "Agents are assigned immediately after receiving the required information, so you can start handling customer queries right away." },
  { title: "How Can I download Reports ?", content: "Agents are assigned immediately after receiving the required information, so you can start handling customer queries right away." },
  { title: "Is my data safe with JustTalk ?", content: "Agents are assigned immediately after receiving the required information, so you can start handling customer queries right away." },
];

const accordionUae = [
  { title: "Affordable at just AED 499", content: "Agents are assigned immediately after receiving the required information, so you can start handling customer queries right away." },
  { title: "Need help Setting Up ?", content: "Agents are assigned immediately after receiving the required information, so you can start handling customer queries right away." },
  { title: "How Can I download Reports ?", content: "Agents are assigned immediately after receiving the required information, so you can start handling customer queries right away." },
  { title: "Is my data safe with JustTalk ?", content: "Agents are assigned immediately after receiving the required information, so you can start handling customer queries right away." },
];

export default function Pricing() {
  const { region } = useRegion();
  const plans = region === "india" ? pricingPlansForIndia : pricingPlansForUae;
  const items = region === "india" ? accordionIndia : accordionUae;
 

  return (
    <section className="py-16 w-full flex flex-col gap-10">
      {/* ----------  PLANS  ---------- */}
      <div className="container px-4 w-full flex flex-col justify-center items-center py-10">
        <div className="text-center mb-12 flex flex-col gap-3 justify-center">
          <h1 className="text-4xl font-bold text-gray-900">JustTawk Pricing Plans</h1>
          <p className="text-lg text-gray-600 mt-4">
            Get the calling plan that's right for you
            <br />
            Choose the minutes, data, and features you need from the options below.
          </p>
        </div>

        <div className="w-full mt-5 rounded-2xl flex justify-center gap-5 flex-wrap">
          {plans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>

      {/* ----------  FAQ  ---------- */}
      <div className="section-2 w-full flex flex-col justify-center items-center gap-4 bg-[#F4F4E4]">
        <div className="heading w-full flex flex-col py-6 gap-2 justify-center items-center">
          <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
          <p className="text-xl">Find Clear and Detailed Answers to All Your Questions Here</p>
        </div>

        <div className="accordian-section w-full max-w-2xl py-6 flex flex-col gap-3 justify-center items-center">
          <CustomAccordion items={items} isPricing={true} />
          <button className="bg-[#EC8D36] rounded-2xl px-5 py-2 text-white hover:underline">
            {region === "india" ? "Free Demo" : "Sign Up Now"}
          </button>
        </div>
      </div>
    </section>
  );
}