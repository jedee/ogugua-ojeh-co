import { Link } from 'react-router-dom';

const areas = [
  {
    title: 'Real Estate & Property Law',
    desc: 'Land acquisition, title verification, development agreements, lease documentation, and estate planning across Abuja.',
    icon: '🏛️',
  },
  {
    title: 'Commercial Law',
    desc: 'Contract drafting and negotiation, commercial transactions, and regulatory compliance for businesses of all sizes.',
    icon: '⚖️',
  },
  {
    title: 'Corporate Advisory',
    desc: 'Business formation, governance and board advisory, and mergers & acquisitions support for established enterprises.',
    icon: '📋',
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="min-h-[70vh] flex items-center bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#C9A84C] text-sm font-semibold tracking-widest uppercase mb-4">
              Abuja Law Firm
            </p>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-[#1B4332] leading-tight mb-6">
              Secure<br />what matters.
            </h1>
            <p className="text-[#4A6741] text-lg leading-relaxed mb-8 max-w-md">
              Ogugua Ojeh &amp; Co. provides strategic legal counsel to property developers,
              commercial enterprises, and families navigating high-stakes transactions in Nigeria.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link to="/contact" className="px-6 py-3 bg-[#1B4332] text-[#FAFAF7] text-sm font-semibold rounded hover:bg-[#2D5C3F] transition-colors">
                Schedule a Consultation
              </Link>
              <Link to="/practice-areas" className="px-6 py-3 border border-[#1B4332]/20 text-[#1B4332] text-sm font-semibold rounded hover:bg-[#1B4332]/5 transition-colors">
                Our Practice Areas
              </Link>
            </div>
          </div>
          <div className="hidden md:flex justify-center">
            <div className="w-64 h-64 rounded-full border-8 border-[#1B4332]/10 flex items-center justify-center">
              <div className="w-48 h-48 rounded-full bg-[#1B4332]/8 flex items-center justify-center">
                <span className="text-6xl">⚖️</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credibility bar */}
      <section className="bg-[#1B4332] py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[#C9A84C] text-sm tracking-widest uppercase font-semibold">
            Trusted by Abuja&apos;s most discerning clients
          </p>
        </div>
      </section>

      {/* Practice areas */}
      <section className="bg-[#FAFAF7] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B4332] mb-4">
              Practice Areas
            </h2>
            <p className="text-[#4A6741] max-w-lg mx-auto">
              Focused expertise across the legal dimensions that protect and grow your assets.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {areas.map(a => (
              <div key={a.title} className="bg-white border border-[#1B4332]/10 rounded p-8 hover:border-[#C9A84C]/40 transition-colors">
                <span className="text-3xl mb-4 block">{a.icon}</span>
                <h3 className="font-serif text-xl font-bold text-[#1B4332] mb-3">{a.title}</h3>
                <p className="text-sm text-[#4A6741] leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#C9A84C]/10 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-serif font-bold text-[#1B4332] mb-4">
            Ready to secure what matters?
          </h2>
          <p className="text-[#4A6741] mb-8 max-w-md mx-auto">
            Speak with our team to understand how we can protect your transaction, your business, or your legacy.
          </p>
          <Link to="/contact" className="inline-block px-8 py-3 bg-[#1B4332] text-[#FAFAF7] text-sm font-semibold rounded hover:bg-[#2D5C3F] transition-colors">
            Get in Touch
          </Link>
        </div>
      </section>
    </main>
  );
}
