
// import callIcon from "../../assets/images/arrow-right6.svg";
// import whatsappIcon from "../../assets/images/whatsapp.svg";
// import emailIcon from "../../assets/images/email.svg";
// import smsIcon from "../../assets/images/sms.svg";
// import ticketIcon from "../../assets/images/ticket.svg";
// import socialIcon from "../../assets/images/social.svg";;
// import { useRegion } from "../../context/RegionContext"
// import { Link } from "react-router-dom";


// export default function TopSection() {

//   const { region, setRegion } = useRegion();


//   const itens = [
//     { "icon": callIcon, "content": "Inbound Call" },
//     { "icon": callIcon, "content": "Outbound Call" },
//     { "icon": emailIcon, "content": "Email" },
//     { "icon": smsIcon, "content": "SMS" },
//     { "icon": whatsappIcon, "content": "WhatsApp" },
//     { "icon": callIcon, "content": " IVR" },
//     { "icon": callIcon, "content": "ChatBot" },
//     { "icon": socialIcon, "content": "Social Media" },
//     { "icon": ticketIcon, "content": " Ticket Forms" },
//   ];

//   const ctaOptions = [
//     { "icon": callIcon, "count": "1500+ /n Tickets Solved" },
//     { "icon": callIcon, "count": "112+ /n Happy Customers" },
//     { "icon": callIcon, "count": "35+ /n Industries Served" },
//     { "icon": callIcon, "count": "27%/n  LOBs Covered" },
//   ];

//   return (
//     <div className="bg-[#F5F0ED] relative h-[540px] flex flex-col items-center justify-center">
//       {/* //section-1 */}
//       <div className="top w-full h-[65%] flex flex-col items-center justify-center">
//         {/* The text and button container */}
//         <div className="text text-center flex flex-col items-center gap-2">
//           <h1 className="text-4xl font-bold w-[60%] text-center">
//             {region === "india" ? "India's First":"UAE's" }<span className="text-[#EC8D36]"> Subscription-Based</span> Customer Communication Platform at {region === "india" ? "4,999" : "AED 499"}
//           </h1>
//           <p className="text-xl">
//             Communicate on Your Terms. | No Contracts. | No Overspending
//           </p>
//           <button  className="bg-[#EC8D36] w-fit text-white rounded-2xl p-2 px-4 hover:underline"> {/* Added padding for better button styling */}
//             <Link to="https://app.justtawk.ae/" target="_main"> {region === "india" ?  "Get your 30-day free demo":"Get Your Free demo" } </Link>
//           </button>
//           <h4 className="mt-2">Cancel anytime during trial.</h4>
//         </div>

//         {/* The items container */}
//         <div className="items w-full flex justify-center gap-4 mt-4">
//           {itens.map((item, index) => {
//             return (
//               <div key={index} className="flex gap-1 items-center">
//                 <img src={item.icon} alt="icon" className="h-4 w-4" /> {/* Added h-4 and w-4 to resize the images */}
//                 <p className="text-sm">{item.content}</p>
//               </div>
//             );
//           })}
//         </div>

//         {/* The highlights container */}
//         <div className="highlights w-full py-5 flex justify-center gap-4 mt-4 text-xl bg-[#F5F7FA] ">
//           <h2 className="text-[#EC923C] font-semibold">Key Highlights:</h2>
//           <p>24/7 Support an Affordable Price</p>
//           <p>Multi-Language Support</p>
//           <p>Customized Subscription Plans</p>
//         </div>
//       </div>

//       <div className="bottom h-[35%] w-full flex flex-col items-center justify-center">
//         <div className="center-div bg-[#4A56AB] w-[80%] py-10 px-5 text-white flex justify-center items-center gap-3 rounded-3xl">
//           {ctaOptions.map((optin, index) => {
//             return (
//                <div className="flex items-center gap-3">
//                      <img className="w-10 h-10 " src="https://justtawk.com/images/counter-01.svg" alt="" />
//                      <div className="text">
//                         <h1 className="text-xl font-bold">{optin.count}</h1>
                        
//                      </div>
//                </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }








import React, { useEffect, useState } from "react";
import callIcon from "../../assets/images/arrow-right6.svg";
import whatsappIcon from "../../assets/images/whatsapp.svg";
import emailIcon from "../../assets/images/email.svg";
import smsIcon from "../../assets/images/sms.svg";
import ticketIcon from "../../assets/images/ticket.svg";
import socialIcon from "../../assets/images/social.svg";
import { useRegion } from "../../context/RegionContext";
import { Link } from "react-router-dom";

/* ----------  ANIMATED COUNTER  ---------- */
const AnimatedCounter = ({ finalValue, startFrom }) => {
  const [display, setDisplay] = useState(startFrom);

  useEffect(() => {
    const finalNum = parseInt(finalValue.replace(/\D/g, ""), 10);
    const startNum = parseInt(startFrom.toString().replace(/\D/g, ""), 10);
    if (isNaN(finalNum) || isNaN(startNum)) return;

    let current = startNum;
    const distance = finalNum - startNum;
    const duration = 1500;                       // ms
    const stepTime = Math.max(10, Math.floor(duration / distance));

    const timer = setInterval(() => {
      current += 1;
      setDisplay(current.toLocaleString());
      if (current >= finalNum) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, [finalValue, startFrom]);

  const parts = finalValue.split("/n");
  return (
    <>
      <h1 className="text-xl font-bold">
        {display}
        {parts[0].replace(/\d+/g, "")}
      </h1>
      <p className="text-sm">{parts[1]?.trim()}</p>
    </>
  );
};

/* ----------  MAIN COMPONENT  ---------- */
export default function TopSection() {
  const { region } = useRegion();

  const itens = [
    { icon: callIcon, content: "Inbound Call" },
    { icon: callIcon, content: "Outbound Call" },
    { icon: emailIcon, content: "Email" },
    { icon: smsIcon, content: "SMS" },
    { icon: whatsappIcon, content: "WhatsApp" },
    { icon: callIcon, content: "IVR" },
    { icon: callIcon, content: "ChatBot" },
    { icon: socialIcon, content: "Social Media" },
    { icon: ticketIcon, content: "Ticket Forms" },
  ];

  /* counters:  start → final */
  const ctaOptions = [
    { icon: callIcon, count: "1500+/nTickets Solved", start: 1400 },
    { icon: callIcon, count: "112+/nHappy Customers", start: 80 },
    { icon: callIcon, count: "35+/nIndustries Served", start: 30 },
    { icon: callIcon, count: "27%/nLOBs Covered", start: 20 },
  ];

  return (
    <div className="bg-[#F5F0ED] relative h-[540px] flex flex-col items-center justify-center">
      <div className="top w-full h-[65%] flex flex-col items-center justify-center">
        <div className="text text-center flex flex-col items-center gap-2">
          <h1 className="text-4xl font-bold w-[60%] text-center">
            {region === "india" ? "India's First" : "UAE's"}{" "}
            <span className="text-[#EC8D36]">Subscription-Based</span> Customer
            Communication Platform at {region === "india" ? "₹4,999" : "AED 499"}
          </h1>
          <p className="text-xl">
            Communicate on Your Terms. | No Contracts. | No Overspending
          </p>
          <button className="bg-[#EC8D36] w-fit text-white rounded-2xl p-2 px-4 hover:underline">
            <Link to="https://app.justtawk.ae/" target="_main">
              {region === "india"
                ? "Get your 30-day free demo"
                : "Get Your Free demo"}
            </Link>
          </button>
          <h4 className="mt-2">Cancel anytime during trial.</h4>
        </div>

        <div className="items w-full flex justify-center gap-4 mt-4">
          {itens.map((item, index) => (
            <div key={index} className="flex gap-1 items-center">
              <img src={item.icon} alt="icon" className="h-4 w-4" />
              <p className="text-sm">{item.content}</p>
            </div>
          ))}
        </div>

        <div className="highlights w-full py-5 flex justify-center gap-4 mt-4 text-xl bg-[#F5F7FA]">
          <h2 className="text-[#EC923C] font-semibold">Key Highlights:</h2>
          <p>24/7 Support an Affordable Price</p>
          <p>Multi-Language Support</p>
          <p>Customized Subscription Plans</p>
        </div>
      </div>

      <div className="bottom h-[35%] w-full flex flex-col items-center justify-center">
        <div className="center-div bg-[#4A56AB] w-[80%] py-10 px-5 text-white flex justify-center items-center gap-3 rounded-3xl">
          {ctaOptions.map((opt, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <img
                className="w-10 h-10"
                src="https://justtawk.com/images/counter-01.svg"
                alt=""
              />
              <div className="text">
                <AnimatedCounter
                  finalValue={opt.count}
                  startFrom={opt.start}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}