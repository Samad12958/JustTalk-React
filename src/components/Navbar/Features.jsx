
import { useState } from "react";

const menu = [
  { id: "overview",  label: "Affordable at just ₹4,999/month", image:"https://justtawk.com/ae/images/2.svg" },
  { id: "zero",      label: "Zero commitments", image:"https://justtawk.com/ae/images/1.svg" },
  { id: "unlimited", label: "Unlimited communication handling", image:"https://justtawk.com/ae/images/2.svg"},
  { id: "monitoring",label: "Easy monitoring on the go", image:"https://justtawk.com/ae/images/3.svg" },
  { id: "24x7",      label: "Communicates 24*7", image:"https://justtawk.com/ae/images/4.svg"},
];

const content = {
  overview: (
    <div className="text-sm text-gray-600">
      {/* Intentionally left blank per requirement */}
    </div>
  ),
  zero: (
    <div className="text-sm text-gray-700 space-y-3">
      <div className="flex items-center gap-3 mb-4">
        <img src={menu.find(item => item.id === 'zero').image} alt="Zero commitments" className="w-8 h-8" />
        <h3 className="text-lg font-semibold">ZERO COMMITMENTS</h3>
      </div>
      <p className="font-medium">We Work on Your Terms.</p>
      <div className="space-y-2">
        <p>- Flexibility: Start and stop anytime. No long-term commitments.</p>
        <p>- Tailored Plans: Customize services to fit your exact needs.</p>
        <p>- Cost: No upfront surprises—just predictable, budget-friendly monthly payments.</p>
        <p>- Control: Scale up or down as your business evolves.</p>
        <p>- Risk-Free Trial: Try us for 30 days with no obligations. Cancel anytime if you're not satisfied.</p>
      </div>
    </div>
  ),
  unlimited: (
    <div className="text-sm text-gray-700 space-y-3">
      <div className="flex items-center gap-3 mb-4">
        <img src={menu.find(item => item.id === 'unlimited').image} alt="Unlimited communication" className="w-8 h-8" />
        <h3 className="text-lg font-semibold">UNLIMITED COMMUNICATION HANDLING</h3>
      </div>
      <div className="space-y-2">
        <p>- More Than 100 Calls/Day</p>
        <p>- Omnichannel Support</p>
      </div>
      <p className="font-medium mt-3">Communicate where your customers are:</p>
      <div className="space-y-2">
        <p>- Inbound and Outbound Calls</p>
        <p>- Email</p>
        <p>- WhatsApp</p>
        <p>- SMS</p>
        <p>- IVR</p>
        <p>- Chatbots</p>
        <p>- Social Media</p>
        <p>- Ticket Forms</p>
      </div>
    </div>
  ),
  monitoring: (
    <div className="text-sm text-gray-700 space-y-3">
      <div className="flex items-center gap-3 mb-4">
        <img src={menu.find(item => item.id === 'monitoring').image} alt="Easy monitoring" className="w-8 h-8" />
        <h3 className="text-lg font-semibold">EASY MONITORING ON THE GO</h3>
      </div>
      <p>Manage everything remotely—your call center goes where you go.</p>
      <div className="space-y-2">
        <p>- Multi-Device Access</p>
        <p>- Built-In CRM</p>
        <p>- Call Recording</p>
      </div>
    </div>
  ),
  "24x7": (
    <div className="text-sm text-gray-700 space-y-3">
      <h3 className="text-lg font-semibold mb-4">COMMUNICATES 24*7</h3>
      <p>Always Available for Your Customers. Never miss a call, lead, or opportunity—day or night.</p>
      <div className="space-y-2">
        <p>- <strong>Peak Demand? Covered!</strong> Handle busy periods without breaking a sweat.</p>
        <p>- <strong>Unexpected Surges? No Problem!</strong> Be ready for sudden spikes in traffic during promotions or events.</p>
        <p>- <strong>Beyond Office Hours? We've Got You!</strong> Ensure your customers are supported 24/7, even when your team isn't around.</p>
      </div>
    </div>
  ),
};

export default function Features({ setOpenDropdown }) {
  const [active, setActive] = useState("zero");

  return (
    <div className="flex w-[720px] divide-x divide-gray-200">
      {/* Left menu */}
      <aside className="w-56 pr-4 py-4">
        <div className="space-y-1">
          {menu.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActive(item.id);
                if (item.id === "overview") setOpenDropdown(null);
              }}
              className={`w-full text-left px-3 py-2 rounded text-sm transition-colors flex items-center gap-3
                ${
                  active === item.id
                    ? "bg-[#E1E1F5] text-black font-semibold"
                    : "hover:text-[#427BC5] text-gray-700"
                }`}
            >
              <img src={item.image} alt={item.label} className="w-5 h-5 flex-shrink-0" />
              <span className="flex-1">{item.label}</span>
            </button>
          ))}
        </div>
      </aside>

      {/* Right content */}
      <main className="flex-1 pl-6 py-4">{content[active]}</main>
    </div>
  );
}