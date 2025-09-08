const features = [
  {
    number: "1",
    image:"https://justtawk.com/images/number-01.png",
    title: "Invest in Agent",
    description: "Our agents undergo comprehensive training in product knowledge, customer service skills, and conflict resolution, ensuring they deliver seamless and professional support every time."
  },
  {
    number: "2", 
    image:"https://justtawk.com/images/number-02.png",
    title: "Smart Call Routing for Faster Resolutions",
    description: "AI-powered call routing ensures customers are instantly connected to the right agent, reducing wait times and improving problem resolution."
  },
  {
    number: "3",
    image:"https://justtawk.com/images/number-03.png",
    title: "Quality-First Approach", 
    description: "We believe in constant improvement—by regularly monitoring and analyzing call recordings, we enhance service delivery and customer experience."
  },
  {
    number: "4",
    image:"https://justtawk.com/images/number-04.png",
    title: "Tech-Driven Support",
    description: "CRM-integrated solutions give agents instant access to customer data, enabling personalized and informed interactions that build stronger relationships."
  },
  {
    number: "5",
    image:"https://justtawk.com/images/number-05.png",
    title: "Empowered Agents, Satisfied Customers",
    description: "Our agents are given the authority to resolve issues independently, minimizing escalations and ensuring quick, effective solutions."
  },
  {
    number: "6", 
    image:"https://justtawk.com/images/number-06.png",
    title: "Data-Backed Performance Metrics",
    description: "We track key performance indicators like first-call resolution, average handle time, and customer satisfaction, continuously refining our approach to meet evolving needs."
  },
  {
    number: "7",
    image:"https://justtawk.com/images/number-07.png",
    title: "Continuous Feedback, Continuous Growth",
    description: "At JustTawk, learning never stops—regular performance feedback helps our agents improve, innovate, and elevate customer satisfaction."
  },
  {
    number: "8",
    image:"https://justtawk.com/images/number-08.png",
    title: "Impact That Matters", 
    description: "Every interaction is an opportunity to create a lasting impression. With Just Tawk, businesses not only optimize their communication but also elevate their brand reputation through exceptional customer service."
  }
];

export default function Section9() {
  return (
    <div className="relative bg-[#F7F7E9] py-20 px-4 md:px-8">
      {/* Top Heading */}
      <div className="heading w-full flex flex-col gap-6 text-center justify-center items-center mb-16">
        <h3 className="text-3xl md:text-4xl font-medium max-w-4xl leading-tight">
          3 Simple Reasons To Trust JustTawk
        </h3>
        <p className="text-base md:text-lg text-gray-600 max-w-4xl leading-relaxed">
          Have questions or need assistance? We're here to help! Reach out to us for customer support, <br className="hidden md:inline" />
          partnership opportunities, or any inquiries about our services. <br className="hidden md:inline" />
          Our team is available 24/7 to ensure you get the best experience with Just Tawk.
        </p>
      </div>

      {/* Features Grid */}
      <div className="mb-20 w-full flex justify-center gap-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
          {features.map((feature, index) => (
            <div key={index} className="flex gap-4 md:gap-6 items-start">
              {/* Number Image */}
              <div className="flex-shrink-0">
                <img 
                  src={feature.image} 
                  alt={`Number ${feature.number}`}
                  className="w-6 h-6 md:w-8 md:h-18 object-contain"
                />
              </div>
              
              {/* Content */}
              <div className="flex-1">
                <h4 className="text-lg md:text-xl lg:text-2xl font-semibold text-gray-900 mb-2 md:mb-3 leading-tight">
                  {feature.title}
                </h4>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Heading */}
      <div className="bottom-heading w-full flex flex-col gap-8 text-center justify-center items-center">
        <h3 className="text-3xl md:text-4xl font-medium max-w-5xl leading-tight">
          Join thousands of businesses using Justtawk <br className="hidden md:inline" />
          for effortless communication!
        </h3>
        
        <button className="bg-[#EC8D36] rounded-full px-8 py-4 hover:bg-orange-500 hover:shadow-lg transition-all duration-300 text-white font-medium text-lg">
          Start Your Free trial today!
        </button>
      </div>
    </div>
  );
}