

export default function Privacy() {
  return (
    <main className="bg-white px-4 sm:px-6 md:px-8 lg:px-12 py-12 md:py-16">
      <div className="max-w-4xl mx-auto text-gray-900">

        {/* ---- PAGE TITLE ---- */}
        <h1 className="text-3xl md:text-4xl font-bold mb-8 text-left">
          JustTawk Privacy Policy
        </h1>

        {/* ---- INTRODUCTION ---- */}
        <section className="mb-10">
          <p className="text-base md:text-lg leading-relaxed">
            JustTawk is a product of Triotech Bizserve Pvt. Ltd. ("Triotech", "we", "our", or "us"), and we are committed to safeguarding your privacy and handling your personal data with transparency, integrity, and care.
          </p>
          <p className="text-base md:text-lg leading-relaxed mt-4">
            This Privacy Policy explains what information we collect when you use JustTawk, why we collect it, how we use it, and how you can manage or delete your data.
          </p>
        </section>

        {/* ---- INFORMATION WE COLLECT ---- */}
        <section className="mb-10">
          <h2 className="text-xl md:text-2xl font-semibold mb-4">Information We Collect</h2>
          <p className="text-base leading-relaxed mb-3">
            We may collect both personal and technical information from users who interact with JustTawk.
          </p>

          <h3 className="text-lg font-semibold mb-2">Personal Information (only if voluntarily provided):</h3>
          <ul className="list-disc ml-6 space-y-1 text-base">
            <li>Full name</li>
            <li>Email address</li>
            <li>Profile image (if applicable)</li>
            <li>Contact number or other communication details</li>
            <li>Business, billing, or account-related information</li>
          </ul>

          <h3 className="text-lg font-semibold mb-2 mt-6">Technical & Device Information:</h3>
          <ul className="list-disc ml-6 space-y-1 text-base">
            <li>IP address</li>
            <li>Device type, operating system</li>
            <li>Browser type and version</li>
            <li>Referrer URLs, timestamps of access</li>
            <li>In-app usage behavior and interactions</li>
          </ul>
        </section>

        {/* ---- HOW WE USE YOUR INFORMATION ---- */}
        <section className="mb-10">
          <h2 className="text-xl md:text-2xl font-semibold mb-4">How We Use Your Information</h2>
          <p className="text-base leading-relaxed mb-3">
            Your data is collected and used solely to provide and improve the JustTawk platform. Specifically, we use it to:
          </p>
          <ul className="list-disc ml-6 space-y-1 text-base">
            <li>Authenticate users and manage user accounts</li>
            <li>Deliver and maintain key features of JustTawk</li>
            <li>Offer customer service and resolve technical issues</li>
            <li>Analyze usage patterns to enhance performance and user experience</li>
            <li>Prevent fraud, abuse, or unauthorized access</li>
            <li>Fulfil legal or regulatory obligations</li>
          </ul>
          <p className="text-base leading-relaxed mt-4">
            We do not sell, rent, or trade your personal data to third parties.
          </p>
        </section>

        {/* ---- HOW WE STORE AND PROTECT YOUR DATA ---- */}
        <section className="mb-10">
          <h2 className="text-xl md:text-2xl font-semibold mb-4">How We Store and Protect Your Data</h2>
          <p className="text-base leading-relaxed mb-3">
            Triotech implements industry-standard security protocols to protect your data:
          </p>
          <ul className="list-disc ml-6 space-y-1 text-base">
            <li>All data is transmitted over secure HTTPS connections</li>
            <li>Stored data is encrypted on secure servers</li>
            <li>Access to personal data is strictly limited to authorized personnel</li>
            <li>Regular security audits and compliance checks are conducted</li>
          </ul>
        </section>

        {/* ---- DATA SHARING ---- */}
        <section className="mb-10">
          <h2 className="text-xl md:text-2xl font-semibold mb-4">Data Sharing</h2>
          <p className="text-base leading-relaxed mb-3">
            We only share your data when necessary and with trusted third parties under strict privacy agreements. These include:
          </p>
          <ul className="list-disc ml-6 space-y-1 text-base">
            <li>Cloud hosting or infrastructure service providers</li>
            <li>Analytics or customer support platforms (to enhance your experience)</li>
            <li>Government or legal entities, only if legally required</li>
          </ul>
          <p className="text-base leading-relaxed mt-4">
            We never share your data with advertisers or third-party marketing platforms.
          </p>
        </section>

        {/* ---- YOUR RIGHTS ---- */}
        <section className="mb-10">
          <h2 className="text-xl md:text-2xl font-semibold mb-4">Your Rights</h2>
          <p className="text-base leading-relaxed mb-3">
            Depending on your jurisdiction, you may have the right to:
          </p>
          <ul className="list-disc ml-6 space-y-1 text-base">
            <li>Request a copy of the data we hold about you</li>
            <li>Correct or update inaccurate or outdated information</li>
            <li>Request deletion of your personal data</li>
            <li>Withdraw consent for data processing (where applicable)</li>
          </ul>
          <p className="text-base leading-relaxed mt-4">
            To exercise any of these rights, contact us at{" "}
            <a href="mailto:info@triotech.in" className="text-[#243D90] underline">
              info@triotech.in
            </a>
          </p>
        </section>

        {/* ---- CONSENT ---- */}
        <section>
          <p className="text-base leading-relaxed">
            By accepting this, you agree to receive emails and SMS notifications regarding updates and information related to JustTawk.
          </p>
        </section>
      </div>
    </main>
  );
}