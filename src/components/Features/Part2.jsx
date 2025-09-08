

export default function Part2(){

    const imageSection =[

        {image :"https://justtawk.com/images/features-img-07.png", heading:"Flexibility", para:"Scale up or down effortlessly with our no-commitment plans."},
        {image :"https://justtawk.com/images/features-img-08.png", heading:"Reliability", para:"Stay connected 24/7 with seamless call handling and automation."},
        {image :"https://justtawk.com/images/features-img-09.png", heading:"Efficiency", para:"Reduce wait times and streamline communication with customers."},
    ]

    return <div className="bg-[#F7F6E7] w-full flex flex-col justify-center itens-center "> 
       
       <div className="heading w-full flex flex-col gap-3 justify-center">

        <h1 className="tex-3xl font-semibold ">3 Simple Reasons To Trust JustTawk</h1>
        <p>Have questions or need assistance? We’re here to help! Reach out to us for customer support, <br />
partnership opportunities, or any inquiries about our services. <br />
Our team is available 24/7 to ensure you get the best experience with Just Tawk.</p>
       </div>


       <div className="image-section w-full flex gap-4 justify-center items-center flex-wrap">

           {imageSection.map((s,idx)=>{
              return <div className="card w-[400px] h-[300px] rounded-2xl">
                <div className="image">
                    <img src={s.image} alt={s.heading} />
                </div>

                <h2>{s.heading}</h2>
                <p>{s.para}</p>
           </div>
           })
           }
        </div> 


    </div>
}