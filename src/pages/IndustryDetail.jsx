// import { useParams } from "react-router-dom";
// import { useRegion } from "../context/RegionContext";
// import indiaIndustries from "../data/industriesIndia.json";
// import uaeIndustries from "../data/industriesUae.json";
// import arrow from "../assets/images/right.svg"
// import callIcon from "../assets/images/phone.svg";
// import { Link } from "react-router-dom";

// export default function IndustryDetail() {
//   const { '*': slug } = useParams();
//   const { region } = useRegion();


//   const data = region === "india" ? indiaIndustries : [...indiaIndustries, ...uaeIndustries];
//   const industry = data.find((item) => item.slug === slug);
//   console.log(industry);
//   if (!industry) {
//     return <h2 className="p-6">Industry not found</h2>;
//   }

//   return (
//     <div>

//       <div className="container-section w-full h-auto  flex  flex-col gap-10 justify-center items-center ">
//         <div className="section-1 bg-[#E7F4FB]">

//         <div className="heading my-[5%] w-full  flex flex-col gap-2 justify-center items-center text-center ">
//           <h1 className="text-4xl w-[40%] font-bold ">Optimizing Client <span>Communication</span> with JustTawk</h1>
//           <p className="w-[55%]">BPO companies handle vast amounts of client interactions.
//             JustTawk streamlines communication processes, ensuring efficiency and client satisfaction.
//           </p>
//         </div>

//         <div className="value-add-section mt-8 flex gap-4 justify-center items-center">

//           <div className="left w-[45%] rounded-2xl overflow-hidden">
//             <img src="https://justtawk.com/images/bpo1.jpeg" alt="industry image" />
//           </div>

//           <div className="right flex flex-col gap-3">
//             <h2 className="font-medium text-3xl ">How JustTawk Adds Value:</h2>

//             <div className="features flex flex-col gap-3">
//               <div className="row flex items-center gap-2 ">
//                 <img src={arrow} alt="arrow" />
//                 <p>Automates routine client communications</p>
//               </div>
//               <div className="row flex items-center gap-2 ">
//                 <img src={arrow} alt="arrow" />
//                 <p>Provides real-time updates and notifications</p>
//               </div>
//               <div className="row flex items-center gap-2 ">
//                 <img src={arrow} alt="arrow" />
//                 <p>Enhances client onboarding experiences</p>
//               </div>
//               <div className="row flex items-center gap-2 ">
//                 <img src={arrow} alt="arrow" />
//                 <p>Facilitates feedback collection for service improvement</p>
//               </div>
//             </div>
//           </div>
//         </div>
         
        

//          <div className="keyfeatures-section mt-8 flex gap-4 justify-center items-center">
          
//           <div className="left flex flex-col gap-3">
//             <h2 className="font-medium text-3xl ">Key Features for BPO</h2>

//             <div className="features flex flex-col gap-3">
//               <div className="row flex items-center gap-2 ">
//                 <img src={arrow} alt="arrow" />
//                 <p>Automates routine client communications</p>
//               </div>
//               <div className="row flex items-center gap-2 ">
//                 <img src={arrow} alt="arrow" />
//                 <p>Provides real-time updates and notifications</p>
//               </div>
//               <div className="row flex items-center gap-2 ">
//                 <img src={arrow} alt="arrow" />
//                 <p>Enhances client onboarding experiences</p>
//               </div>
//               <div className="row flex items-center gap-2 ">
//                 <img src={arrow} alt="arrow" />
//                 <p>Facilitates feedback collection for service improvement</p>
//               </div>
//             </div>
//           </div>



//           <div className="right w-[45%] rounded-2xl overflow-hidden">
//             <img src="https://justtawk.com/images/bpo2.jpeg" alt="industry image" />
//           </div>

          
//         </div>
//       </div>


//       <div className="section-2 flex bg-[#F7F7EC]">

//           <div className="user-story-section flex gap-3 justify-center items-center my-8">

//              <div className="left w-[30%] rounded-2xl overflow-hidden">
//             <img src="https://justtawk.com/images/bpo2.jpeg" alt="industry image" />
//           </div>  
           
//            <div className="right flex flex-col gap-3">
//             <div className="text flex flex-col gap-2">
//                <h2 style={{letterSpacing : "-2px"}} className="font-medium text-3xl">Real User Story </h2>
//                <p className="w-[60%]">Implementing JustTawk in our BPO operations led to a 20% increase in client satisfaction scores. It streamlined our communication workflows</p>

//                <div className="author-and-location">
//                   <h4><span className="font-bold">— Anita Desai,</span> Client Relations Head, Pune</h4>
//                </div>
//             </div>
//           </div>

//           </div>

        



//       </div>

//       <div className="section-3 w-full h-40 bg-[#E7F4FB] flex flex-col gap-4 justify-center items-center">
//         <div className="cta-footer min-w-fit w-[55%] bg-[#FFFFFF] h-20 rounded-2xl flex items-center justify-center gap-3 ">
//               <img className="w-6 h-6" src={callIcon} alt="call icon" />
//               <p>Enhance BPO Client Interactions → <Link to="https://app.justtawk.com/" target="_blank"><span className="text-[#0A58CA] hover:underline">Discover JustTawk Solutions</span></Link></p>
//         </div>
//       </div>
//       </div>


//     </div>
//   );
// }





import { useParams } from "react-router-dom";
import { useRegion } from "../context/RegionContext";
import indiaIndustries from "../data/industriesIndia.json";
import uaeIndustries from "../data/industriesUae.json";
import arrow from "../assets/images/right.svg";
import callIcon from "../assets/images/phone.svg";
import { Link } from "react-router-dom";

export default function IndustryDetail() {
  const { '*': slug } = useParams();
  const { region } = useRegion();

  const data = region === "india" ? indiaIndustries : [...indiaIndustries, ...uaeIndustries];
  const industry = data.find((item) => item.slug === slug);
  console.log(industry);
  if (!industry) {
    return <h2 className="p-6">Industry not found</h2>;
  }

  return (
    <div className="w-full flex flex-col items-center bg-white">
      {/* Responsive container for all sections */}
      <div className="container-section w-full max-w-6xl px-4 md:px-8 lg:px-12 flex flex-col gap-10 md:gap-14 lg:gap-20 justify-center items-center">

        {/* Section 1 */}
        <div className="section-1 bg-[#E7F4FB] w-full rounded-2xl py-8 md:py-12 flex flex-col gap-8 md:gap-12 items-center">
          <div className="heading w-full flex flex-col gap-2 justify-center items-center text-center">
            <h1 className="text-2xl md:text-4xl w-full md:w-[40%] font-bold mx-auto">
              {industry && industry?.firstSection?.title}
            </h1>
            <p className="w-full md:w-[55%] mx-auto text-base md:text-lg">
              {industry && industry?.firstSection?.shortDescription}
            </p>
          </div>

          <div className="value-add-section mt-8 flex flex-col md:flex-row gap-6 md:gap-10 justify-center items-center w-full">
            <div className="left w-full md:w-[45%] rounded-2xl overflow-hidden flex-shrink-0">
              <img src={industry && industry?.secondSection?.[0].image} alt="industry image" className="w-full h-auto object-cover" />
            </div>
            <div className="right flex flex-col gap-3 w-full md:w-[55%]">
              <h2 className="font-medium text-xl md:text-3xl">{industry && industry?.secondSection?.[0].title}</h2>
              <div className="features flex flex-col gap-3">
                {industry && industry?.secondSection?.[0]?.features.map((feature, index)=>{
                  return (

                  <div key={index} className="row flex items-center gap-2">
                  <img src={arrow} alt="arrow" />
                  <p>{feature}</p>
                </div>
                
                  )
                })}
              </div>
            </div>
          </div>

          <div className="keyfeatures-section mt-8 flex flex-col md:flex-row gap-6 md:gap-10 justify-center items-center w-full">
            <div className="left flex flex-col gap-3 w-full md:w-[55%]">
              <h2 className="font-medium text-xl md:text-3xl">{industry && industry?.secondSection?.[1].title}</h2>
              <div className="features flex flex-col gap-3">
                
              {industry && industry?.secondSection?.[1].features.map((feature, index)=>{
                  return (
                    <div key={index} className="row flex items-center gap-2">
                  <img src={arrow} alt="arrow" />
                  <p>Automates routine client communications</p>
                </div>
                  )
                })}  

               
                
              </div>
            </div>
            <div className="right w-full md:w-[45%] rounded-2xl overflow-hidden flex-shrink-0">
              <img src={industry && industry?.secondSection?.[1].image} alt="industry image" className="w-full h-auto object-cover" />
            </div>
          </div>
        </div>

        {/* Section 2 - User Story */}
        <div className="section-2 w-full bg-[#F7F7EC] rounded-2xl py-8 md:py-12 flex flex-col items-center">
          <div className="user-story-section flex flex-col md:flex-row gap-6 md:gap-10 justify-center items-center w-full">
            <div className="left w-full md:w-[30%] rounded-2xl overflow-hidden flex-shrink-0">
              <img src={industry && industry?.thirdSection?.image} alt="industry image" className="w-full h-auto object-cover" />
            </div>
            <div className="right flex flex-col gap-3 w-full md:w-[70%] items-center md:items-start">
              <div className="text flex flex-col gap-2 w-full md:w-[80%]">
                <h2 style={{ letterSpacing: "-2px" }} className="font-medium text-xl md:text-3xl text-center md:text-left">{industry && industry?.thirdSection?.title}</h2>
                <p className="w-full md:w-[60%] mx-auto md:mx-0 text-base md:text-lg text-center md:text-left">
                {industry && industry?.thirdSection?.description}
                </p>
                <div className="author-and-location text-center md:text-left">
                  <h4><span className="font-bold">{industry && industry?.thirdSection?.author}</span> {industry && industry?.thirdSection?.authorTitle}</h4>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3 - CTA Footer */}
       {
          industry && industry?.footer && ( <div className="section-3 w-full flex flex-col items-center mb-8">
          <div className="cta-footer min-w-fit w-full md:w-[55%] bg-[#E7F4FB] rounded-2xl py-6 px-4 flex flex-col md:flex-row items-center justify-center gap-3 shadow">
            <img className="w-6 h-6 mb-2 md:mb-0" src={callIcon} alt="call icon" />
            <p className="text-center md:text-left text-base md:text-lg">
              {industry?.footer?.text}
              <Link to="/discover-justtawk-solutions">
                <span className="text-[#0A58CA] hover:underline ml-2">{industry?.footer?.buttonText}</span>
              </Link>
            </p>
          </div>
        </div>)
       }

        {/* Extra space after CTA */}
        <div className="w-full" style={{ height: "32px" }}></div>
      </div>

      {/* Responsive styles for small screens */}
      <style>{`
        @media (max-width: 768px) {
          .container-section {
            padding-left: 0.5rem !important;
            padding-right: 0.5rem !important;
          }
          .section-1, .section-2, .section-3 {
            padding-left: 0.5rem !important;
            padding-right: 0.5rem !important;
          }
          .cta-footer {
            width: 100% !important;
            padding: 1rem !important;
          }
        }
      `}</style>
    </div>
  );
}