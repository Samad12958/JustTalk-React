
import callIcon from "../../assets/images/arrow-right6.svg";
import whatsappIcon from "../../assets/images/whatsapp.svg";
import emailIcon from "../../assets/images/email.svg";
import smsIcon from "../../assets/images/sms.svg";
import ticketIcon from "../../assets/images/ticket.svg";
import socialIcon from "../../assets/images/social.svg";;

export default function TopSection() {
  const itens = [
    { "icon": callIcon, "content": "Inbound Call" },
    { "icon": callIcon, "content": "Outbound Call" },
    { "icon": emailIcon, "content": "Email" },
    { "icon": smsIcon, "content": "SMS" },
    { "icon": whatsappIcon, "content": "WhatsApp" },
    { "icon": callIcon, "content": " IVR" },
    { "icon": callIcon, "content": "ChatBot" },
    { "icon": socialIcon, "content": "Social Media" },
    { "icon": ticketIcon, "content": " Ticket Forms" },
  ];

  const ctaOptions = [
    { "icon": callIcon, "count": "1500+ Tickets Solved" },
    { "icon": callIcon, "count": "112+ Happy Customers" },
    { "icon": callIcon, "count": "35+ Industries Served" },
    { "icon": callIcon, "count": "27% LOBs Covered" },
  ];

  return (
    <div className="bg-[#F5F0ED] relative h-[540px] flex flex-col items-center justify-center">
      {/* //section-1 */}
      <div className="top w-full h-[65%] flex flex-col items-center justify-center">
        {/* The text and button container */}
        <div className="text text-center flex flex-col items-center gap-2">
          <h1 className="text-4xl font-bold w-[60%] text-center">
            India's First <span className="text-[#EC8D36]">Subscription-Based</span> Customer Communication Platform at 4,999
          </h1>
          <p className="text-xl">
            Communicate on Your Terms. | No Contracts. | No Overspending
          </p>
          <button className="bg-[#EC8D36] w-fit text-white rounded-2xl p-2 px-4"> {/* Added padding for better button styling */}
            Get Your 30-day Free Demo
          </button>
          <h4 className="mt-2">Cancel anytime during trial.</h4>
        </div>

        {/* The items container */}
        <div className="items w-full flex justify-center gap-4 mt-4">
          {itens.map((item, index) => {
            return (
              <div key={index} className="flex gap-1 items-center">
                <img src={item.icon} alt="icon" className="h-4 w-4" /> {/* Added h-4 and w-4 to resize the images */}
                <p className="text-sm">{item.content}</p>
              </div>
            );
          })}
        </div>

        {/* The highlights container */}
        <div className="highlights flex justify-center gap-4 mt-4 text-sm">
          <h2 className="text-[#EC923C] font-semibold">Key Highlights:</h2>
          <p>24/7 Support an Affordable Price</p>
          <p>Multi-Language Support</p>
          <p>Customized Subscription Plans</p>
        </div>
      </div>

      <div className="bottom h-[35%] w-full flex flex-col items-center justify-center">
        <div className="center-div bg-[#4A56AB] text-white flex justify-center items-center gap-4 rounded-2xl p-4">
          {ctaOptions.map((optin, index) => {
            return (
              <div key={index} className="flex flex-col gap-1 items-center justify-center">
                <img src={optin.icon} alt="icon" className="h-6 w-6" /> {/* Added h-6 and w-6 to resize the images */}
                <h3 className="text-lg font-bold">{optin.count}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}