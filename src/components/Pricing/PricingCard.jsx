

// import React from 'react';
// import icon from "../../assets/images/right.svg"
// import {useRegion} from "../../context/RegionContext"

// export default function PricingCard({ plan }) {
//    const {region} = useRegion();



//   return (
//     <div className={`relative rounded-2xl mt-10 pl-6 py-7 text-black w-[280px] h-fit flex flex-col gap-3 hover:bg-[#243D90] hover:transition-colors hover:ease-in-out hover:text-white`}>
//          {
//             plan.isPopular && ( <button className="bg-[#474E65] text-orange-500 rounded-2xl w-fit px-2 text-sm py-1">Most Popular</button>)
//          }

//       <div className="price-and-period flex flex-col items-start">
        
//          {
//             plan.overAllPrice && (<button className=" rounded-2xl px-5 py-2">{plan?.overAllPrice}</button>)
//          }
//           <h2 className='text-2xl'><span className='font-bold'>{plan?.price}</span> {plan?.period} </h2>
//       </div>


//       <div className="plan-and-description">
//          <h2 className='text-xl font-bold'>{plan?.name}</h2>
//          <p className='text-md'>{plan?.description}</p>
//       </div>



//      <div className="features">
//          {plan?.features.map((feature, index)=>{
//             return <div className='w-full flex gap-2'>
//                  <img src={icon} alt="icon" />
//                  <p className='font-semibold'>{feature}</p>
//             </div>
//          })}

//      </div>
        
      
//       <button className='bg-[#FFF4EA] text-orange-400 rounded-2xl px-5 py-2 w-[150px]'>Choose Plan</button>
//     </div>
//   );
// }




import React from 'react';
import icon from "../../assets/images/right.svg";
import { useRegion } from "../../context/RegionContext";

export default function PricingCard({ plan }) {
  const { region } = useRegion();

  return (
    <div
      className={
        `group relative rounded-2xl bg-white p-6 text-black w-[280px] h-fit flex flex-col gap-4
         shadow-[0_4px_12px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.12)]
         hover:-translate-y-1 transition-all duration-300 ease-in-out
         hover:bg-[#243D90] hover:text-white`
      }
    >
      {/* Popular badge */}
      {plan.isPopular && (
        <div className="absolute -top-3 left-6">
          <span className="bg-[#474E65] text-orange-500 text-xs font-semibold rounded-full px-3 py-1">
            Most Popular
          </span>
        </div>
      )}

      {/* Price block */}
      <div className="price-and-period flex flex-col items-start">
        {plan.overAllPrice && (
          <span className="text-sm text-gray-400 line-through">
            {plan.overAllPrice}
          </span>
        )}
        <h2 className="text-2xl">
          <span className="font-bold">{plan.price}</span> {plan.period}
        </h2>
      </div>

      {/* Plan title & description */}
      <div className="plan-and-description">
        <h3 className="text-xl font-bold">{plan.name}</h3>
        <p className="text-sm text-gray-600 group-hover:text-white/90">
          {plan.description}
        </p>
      </div>

      {/* Features */}
      <div className="features flex flex-col gap-2">
        {plan.features.map((feature, index) => (
          <div key={index} className="flex items-start gap-2">
            <img src={icon} alt="check" className="w-4 h-4 mt-1" />
            <p className="font-semibold text-sm group-hover:text-white/90">
              {feature}
            </p>
          </div>
        ))}
      </div>

      {/* CTA button */}
      <button className="mt-auto bg-[#FFF4EA] text-orange-400 hover:text-blue-600 hover:underline transition-all rounded-2xl px-5 py-2 w-[150px] group-hover:bg-orange-400 group-hover:text-white transition">
        {plan.buttonText}
      </button>
    </div>
  );
}