
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

const groups = [
  {
    title: "Startups & Small Businesses",
    problem: "Limited staff and bandwidth to handle customer queries",
    benefit:
      "Automate support, handle unlimited contacts, and provide 24/7 service — all at an affordable price",
  },
  {
    title: "Healthcare Providers & Clinics",
    problem: "Patients need assistance outside clinic hours",
    benefit:
      "Automate appointment scheduling and FAQs, ensuring support is available 24/7",
  },
  {
    title: "Real-Estate Agencies",
    problem: "Lost leads due to missed calls and delayed follow-ups",
    benefit:
      "Capture and engage leads in real-time, even after hours",
  },
  {
    title: "Travel & Hospitality Businesses",
    problem: "Inquiries during off-hours and language barriers",
    benefit:
      "24/7 AI-driven multilingual support, booking assistance, and customer engagement",
  },
  {
    title: "E-Commerce Stores",
    problem: "Constant back-and-forth with clients disrupting focus",
    benefit:
      "Automate FAQs, appointment booking, and lead handling to free up your time",
  },
  {
    title: "SaaS & Tech Companies",
    problem: "High volume of support tickets and repetitive queries",
    benefit:
      "Use AI to resolve common issues instantly, guide users, and reduce support team load",
  },
];

export default function WhoCanBenefit() {
  return (
    <section className="py-20 px-4 md:px-8 bg-white">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-[#332C5C] mb-12">
        Who Can Benefit from Justtawk
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {groups.map((g) => (
          <Card
            key={g.title}
            className="rounded-2xl p-8 hover:bg-[#E8E8E8] hover:shadow-xl transition-colors duration-300"
          >
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-[#332C73]">
                {g.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Problem: </span>
                {g.problem}
              </p>
              <p className="text-sm text-gray-800">
                <span className="font-semibold">Benefit: </span>
                {g.benefit}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}