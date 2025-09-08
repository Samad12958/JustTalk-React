export default function Section1() {
  const imageSections = [
    {
      image: "https://justtawk.com/images/img-abt-01.png",
      heading: "About Us - JustTawk A Technotask Legacy",
      para:
        "Just Tawk is a proud initiative by Technotask, a company known for revolutionizing the customer service industry.",
      features: [
        {
          heading: "Technotask Legacy",
          para: " With a legacy built on excellence and innovation, Technotask has consistently pushed the boundaries to ensure businesses can deliver world-class customer experiences effortlessly."
        },
        {
          heading: "JustTawk Evolution",
          para: "With a legacy built on excellence and innovation, Technotask has consistently pushed the boundaries to ensure businesses can deliver world-class customer experiences effortlessly."
        }
      ],
      icon: "https://justtawk.com/images/check.png"
    },

    {
      image: "https://justtawk.com/images/img-abt-02.png",
      heading: "Our Story",
      paraArray: [
        "Just Tawk was founded with a simple yet powerful vision: To simplify customer service for businesses of all sizes.",
        "We believe that great communication shouldn’t be a luxury— it should be accessible, affordable, and easy to manage.",
        "By integrating advanced call management, omnichannel communication, and AI -powered tools, we empower businesses to stay connected with their customers anytime, anywhere—without the complexities of hiring, training, and managing in-house staff."
      ]
    },

    {
      image: "https://justtawk.com/images/img-abt-03.png",
      heading: "Our Mission",
      subHeading:
        "At Justtawk, our mission is to empower businesses by providing top-notch, customizable contact center solutions.",
      para:
        "We aim to bridge the gap between companies and their customers by offering reliable, multilingual, and 24/7 support that caters to diverse needs."
    },

    {
      image: "https://justtawk.com/images/img-abt-04.png",
      heading: "Empowering 11,000+ People Through Employment",
      paraArray: [
        "At the heart of JustTawk’s 24/7 support system is our commitment to job creation. JustTawk has proudly employed over 11,000 people, ensuring that businesses not only get uninterrupted customer support but also contribute to a larger cause—empowering individuals with stable careers.",
        "From trained customer service agents to AI integration specialists, our workforce is dedicated to ensuring businesses thrive while creating new opportunities in the job market."
      ]
    }
  ];

  return (
    <div className="relative w-full">
      {imageSections.map((section, index) => {
        // now section 0 = text left, image right
        const isTextLeft = index % 2 === 0;

        return (
          <div
            key={index}
            className={`grid grid-cols-1 md:grid-cols-2 gap-10 items-center py-16 px-6 md:px-20 ${
              index % 2 === 0 ? "bg-[#FAFAFC]" : "bg-[#F7F6E8]"
            }`}
          >
            {/* Text block */}
            <div className={isTextLeft ? "order-1" : "order-2"}>
              <h2 className="text-4xl font-bold text-black">
                {section.heading}
              </h2>

              {section.para && (
                <p className="text-gray-700 mt-4 leading-relaxed">
                  {section.para}
                </p>
              )}

              {section.paraArray && (
                <div className="flex flex-col gap-4 mt-4">
                  {section.paraArray.map((p, i) => (
                    <p key={i} className="text-gray-700 leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              )}

              {section.subHeading && (
                <h3 className="text-xl font-semibold text-[#444] mt-4">
                  {section.subHeading}
                </h3>
              )}

              {section.features && (
                <div className="flex flex-col gap-4 mt-6">
                  {section.features.map((f, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      {section.icon && (
                        <img
                          src={section.icon}
                          alt="icon"
                          className="w-6 h-6 mt-1"
                        />
                      )}
                      <div>
                        <h4 className="font-semibold text-lg">{f.heading}</h4>
                        <p className="text-gray-600">{f.para}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Image block */}
            <div className={isTextLeft ? "order-2" : "order-1"}>
              <img
                src={section.image}
                alt={section.heading}
                className="w-full max-w-lg rounded-lg object-cover shadow-md"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
