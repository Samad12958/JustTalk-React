

import React from 'react';
import icon from "../../assets/images/right.svg"

export default function PricingCard({ plan }) {
  return (
    <div className={`relative rounded-2xl mt-10 pl-6 py-7 text-black w-[280px] h-fit flex flex-col gap-3 hover:bg-[#243D90] hover:transition-colors hover:ease-in-out hover:text-white`}>
        

      <div className="price-and-period">
         {
            plan.isPopular && ( <button className="bg-[#474E65] text-orange-500 rounded-2xl px-5 py-2">Most Popular</button>)
         }
          <h2 className='text-2xl'><span className='font-bold'>{plan?.price}</span> {plan?.period} </h2>
      </div>


      <div className="plan-and-description">
         <h2 className='text-xl font-bold'>{plan?.name}</h2>
         <p className='text-md'>{plan?.description}</p>
      </div>



     <div className="features">
         {plan?.features.map((feature, index)=>{
            return <div className='w-full flex gap-2'>
                 <img src={icon} alt="icon" />
                 <p className='font-semibold'>{feature}</p>
            </div>
         })}

     </div>
        
      
      <button className='bg-[#FFF4EA] text-orange-400 rounded-2xl px-5 py-2 w-[150px]'>Choose Plan</button>
    </div>
  );
}