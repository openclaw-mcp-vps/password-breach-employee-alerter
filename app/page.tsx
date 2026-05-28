export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Nav */}
      <nav className="border-b border-[#21262d] px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <span className="text-[#58a6ff] font-bold text-lg">BreachAlert</span>
        <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] px-4 py-2 rounded font-semibold text-sm hover:bg-[#79b8ff] transition-colors">
          Get Started
        </a>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="inline-block bg-[#161b22] border border-[#21262d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Security for HR &amp; IT Teams
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Alert Employees About<br />
          <span className="text-[#58a6ff]">Password Breaches</span>
        </h1>
        <p className="text-[#8b949e] text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Automatically monitor your team&apos;s email addresses against breach databases like HaveIBeenPwned. Send secure, instant alerts the moment a breach is detected — before attackers exploit it.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] px-8 py-3 rounded-lg font-bold text-base hover:bg-[#79b8ff] transition-colors">
            Start Monitoring — $5/mo
          </a>
          <a href="#faq" className="border border-[#30363d] text-[#c9d1d9] px-8 py-3 rounded-lg font-semibold text-base hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors">
            Learn More
          </a>
        </div>

        {/* Feature pills */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {["HaveIBeenPwned Integration", "Encrypted Employee Data", "Instant Email Alerts", "HR Dashboard", "Breach Reports", "GDPR Friendly"].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#21262d] text-[#8b949e] text-sm px-4 py-2 rounded-full">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Simple, Flat Pricing</h2>
        <p className="text-[#8b949e] mb-12">One plan. Everything included. No surprises.</p>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 shadow-lg shadow-[#58a6ff]/10">
          <div className="text-[#58a6ff] font-bold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$5<span className="text-2xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-8">Per organization. Unlimited employees.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Monitor unlimited employee emails",
              "Real-time breach detection",
              "Automated secure email alerts",
              "HR & IT manager dashboard",
              "Detailed breach reports",
              "Encrypted data storage"
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5 font-bold">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a href={checkoutUrl} className="block w-full bg-[#58a6ff] text-[#0d1117] py-3 rounded-lg font-bold text-base hover:bg-[#79b8ff] transition-colors text-center">
            Get Started Now
          </a>
          <p className="text-[#8b949e] text-xs mt-4">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">How does breach monitoring work?</h3>
            <p className="text-[#8b949e] text-sm leading-relaxed">We securely check your employees&apos; email addresses against HaveIBeenPwned and other breach databases. When a match is found, we immediately send a secure alert to the affected employee and notify your HR or IT manager dashboard.</p>
          </div>
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">Is employee data kept safe?</h3>
            <p className="text-[#8b949e] text-sm leading-relaxed">Yes. All employee data is encrypted at rest and in transit. We use k-anonymity when querying breach APIs so raw email addresses are never exposed. We are GDPR-friendly and never sell your data.</p>
          </div>
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">Who is this built for?</h3>
            <p className="text-[#8b949e] text-sm leading-relaxed">BreachAlert is designed for HR departments and IT managers at small to mid-sized companies who want proactive security without the complexity of enterprise tools. If you manage a team, this is for you.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] py-8 text-center text-[#8b949e] text-sm">
        <p>&copy; {new Date().getFullYear()} BreachAlert. All rights reserved.</p>
      </footer>
    </main>
  );
}
