import { useRegion } from  "../../context/RegionContext"

export default function Section1() {
   const {region} = useRegion();



   const cardItems = [
    {
      image: "https://justtawk.com/images/img-05.png",
      heading: "Send Us an Email",
      para: "info@justtalk.com",
    },
    {
      image: "https://justtawk.com/images/img-10.png",
      heading: "Office Location",
      para:
        "3rd Floor, Ganesh Galaxy City,\nNear Ayodhya Square,\nAyodhya Bypass Road,\nBhopal- 462041",
    },
    {
      image: "https://justtawk.com/images/img-09.png",
      heading: "Call us Now",
      para: "+91 738 9863 549",
    },
  ];


    return <div className="bg-gradient-to-r from-[#F0F9F7] to-[#F9F2E0] relative w-full min-h-[90vh]">


        <div className="text text-center py-4">

            <h1 className="text-5xl font-semibold">JustTawk: Connecting you to <br /> the right answers, fast.</h1>
            <p className="mt-3">Have questions or need assistance? We’re here to help! Reach out to us for customer support, <br />
                partnership opportunities, or any enquiries about our services. <br />
                Our team is available 24/7 to ensure you get the best experience with Just Tawk.</p>

        </div>
       

        <div className="cards-section relative mt-5 bg-[#F0F9F7] w-full flex gap-5 justify-center items-center">
           
          {cardItems.map((card,idx)=>{
                return <div key={idx} className="card text-center w-[350px] px-5 bg-white h-[240px] flex flex-col justify-center items-center rounded-md ">
                 <img className="w-20 h-20" src={card.image} alt="icoo" />
                 <h2 className="text-xl font-bold">{card.heading}</h2>
                 <p>{card.para}</p>
           </div>
           
          })}

        
        </div>


    </div>


}