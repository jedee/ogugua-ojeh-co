export default function Firm() {
  return (
    <main className="bg-[#FAFAF7] min-h-screen">
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="max-w-3xl">
          <p className="text-[#C9A84C] text-sm font-semibold tracking-widest uppercase mb-4">The Firm</p>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#1B4332] leading-tight mb-6">
            A practice built on precision
          </h1>
          <p className="text-[#4A6741] leading-relaxed mb-6">
            Ogugua Ojeh &amp; Co. was established on a straightforward conviction: that serious legal work requires serious attention. We do not take every client. We take the clients whose matters demand the highest level of rigour — and we deliver exactly that.
          </p>
          <p className="text-[#4A6741] leading-relaxed mb-6">
            Our approach is direct. We listen first, we understand the full scope of what you are trying to protect or achieve, and then we move with precision. Every document reviewed, every agreement drafted, every advisory given — done properly, not quickly.
          </p>
          <p className="text-[#4A6741] leading-relaxed">
            In a market where legal services are often commoditised, we remain deliberately focused. Narrow scope, deep expertise, outcomes that speak for themselves.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {[
            { title: 'Discretion', desc: 'Every client engagement is handled with absolute confidentiality. Your affairs do not leave the room.' },
            { title: 'Precision', desc: 'We do not ship drafts. Every document that leaves our office is reviewed to the standard we would apply to our own affairs.' },
            { title: 'Commitment', desc: 'We take on matters we believe we can win. When we work with you, we are invested in your outcome.' },
          ].map(v => (
            <div key={v.title} className="bg-white border border-[#1B4332]/10 rounded p-8">
              <h3 className="font-serif text-xl font-bold text-[#1B4332] mb-3">{v.title}</h3>
              <p className="text-sm text-[#4A6741] leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
