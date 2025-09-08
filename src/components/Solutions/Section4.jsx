// import Card from "../Card";

// export default function Section4() {
//   const cards = [
//     { image: "https://justtawk.com/images/solution-10.png", heading: "Chatbot & AI Integration", para: "Provide instant responses to customer inquiries, reducing wait times." },
//     { image: "https://justtawk.com/images/solution-11.png", heading: "Chatbot & AI Integration", para: "Provide instant responses to customer inquiries, reducing wait times." },
//     { image: "https://justtawk.com/images/solution-12.png", heading: "Chatbot & AI Integration", para: "Provide instant responses to customer inquiries, reducing wait times." },
//     { image: "https://justtawk.com/images/solution-13.png", heading: "Chatbot & AI Integration", para: "Provide instant responses to customer inquiries, reducing wait times." },
//   ];

//   return (
//     <section className="bg-[#F5F7FA] px-4 md:px-8 py-16">
//       <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start gap-10">
//         {/* LEFT */}
//         <div className="md:w-5/12 h-[50vh] flex flex-col justify-center items-center gap-3">
//           <h2 className="text-2xl font-semibold leading-none text-center ">
//             Omnichannel Communication<br />
//             <span className="text-sm font-normal">Be Where your customers are</span>
//           </h2>
//           <p className="text-gray-700 text-center">
//             Today's customers expect businesses to be available on their preferred platforms
//             – Justtawk ensures you meet them there!
//           </p>
//         </div>

//         {/* RIGHT */}
//         <div className="md:w-7/12">
//           <h3 className="text-xl font-semibold mb-4 text-center">Key Omnichannel Features</h3>
//           <div className="flex gap-4 flex-wrap justify-start">
//             {cards.map((card, index) => (
//               <Card key={index} {...card} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



import Card from "../Card";

export default function Section4() {
  const cards = [
    { image: "https://justtawk.com/images/solution-10.png", heading: "Chatbot & AI Integration", para: "Provide instant responses to customer inquiries, reducing wait times." },
    { image: "https://justtawk.com/images/solution-11.png", heading: "Chatbot & AI Integration", para: "Provide instant responses to customer inquiries, reducing wait times." },
    { image: "https://justtawk.com/images/solution-12.png", heading: "Chatbot & AI Integration", para: "Provide instant responses to customer inquiries, reducing wait times." },
    { image: "https://justtawk.com/images/solution-13.png", heading: "Chatbot & AI Integration", para: "Provide instant responses to customer inquiries, reducing wait times." },
  ];

  return (
    <section className="bg-[#F5F7FA] px-4 sm:px-6 md:px-8 lg:px-12 py-16 md:py-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
        {/* LEFT TEXT */}
        <div className="lg:col-span-2 text-center lg:text-left">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#332C5C] leading-tight">
            Omnichannel Communication
            <br />
            <span className="text-sm sm:text-base font-normal text-gray-600">Be Where your customers are</span>
          </h2>
          <p className="text-gray-700 mt-3 max-w-md mx-auto lg:mx-0">
            Today's customers expect businesses to be available on their preferred platforms – Justtawk ensures you meet them there!
          </p>
        </div>

        {/* RIGHT CARDS - always centred */}
        <div className="lg:col-span-3">
          <h3 className="text-xl font-semibold text-[#332C5C] mb-6 text-center">Key Omnichannel Features</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {cards.map((card, idx) => (
              <Card key={idx} {...card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}