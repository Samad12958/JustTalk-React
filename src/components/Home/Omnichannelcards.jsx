
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import Icon from "../../assets/images/arrow-right6.svg";

const channels = [
  { title: "Inbound Calls", desc: "Handle customer interactions efficiently through dedicated phone support.", icon: Icon },
  { title: "Email", desc: "Manage customer queries and feedback seamlessly via email communication.", icon: Icon },
  { title: "WhatsApp", desc: "Provide instant support and updates through WhatsApp messaging.", icon: Icon },
  { title: "SMS", desc: "Stay connected with concise and timely SMS notifications.", icon: Icon },
  { title: "IVR (Interactive Voice Response)", desc: "Automate customer interactions with intelligent voice response systems.", icon: Icon },
  { title: "Chatbots", desc: "Deliver instant assistance and solutions through AI-powered chatbots.", icon: Icon },
  { title: "Social Media", desc: "Engage customers directly on their preferred social platforms.", icon: Icon },
  { title: "Ticket Forms", desc: "Streamline issue tracking and resolution with structured ticket forms.", icon: Icon },
];

export default function OmnichannelCards() {
  return (
    <section className="py-20 px-4 md:px-8 flex flex-col items-center bg-[#F9F9F9]">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Omnichannel Support
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {channels.map((c) => (
          <Card
            key={c.title}
            className="rounded-2xl p-5 border w-[275px] h-[200px] shadow-lg hover:bg-[#E8E8E8] hover:shadow-xl transition-all"
          >
            <CardHeader className="flex items-center space-x-3 mb-2">
              <img src={c.icon} alt={`${c.title} icon`} className="w-5 h-5" />
              <CardTitle className="text-lg">{c.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 leading-relaxed">{c.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}