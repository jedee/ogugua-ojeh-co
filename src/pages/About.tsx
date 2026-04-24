export default function About() {
  return (
    <main className="bg-[#FAFAF7] min-h-screen">
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-[#C9A84C] text-sm font-semibold tracking-widest uppercase mb-4">About</p>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#1B4332] leading-tight mb-6">
              Barr. Ogugua Ojeh
            </h1>
            <p className="text-[#4A6741] leading-relaxed mb-4">
              [Bio content pending — Barr. Ojeh to provide educational background, bar admission details, years in practice, and notable matters.]
            </p>
            <p className="text-[#4A6741] leading-relaxed">
              With a practice spanning commercial law, real estate, and corporate advisory, Barr. Ojeh brings rigour and discretion to every engagement — protecting the interests of clients whose transactions carry significant weight.
            </p>
          </div>
          <div className="bg-white border border-[#1B4332]/10 rounded p-8">
            <h2 className="font-serif text-xl font-bold text-[#1B4332] mb-4">Credentials</h2>
            <ul className="space-y-3 text-sm text-[#4A6741]">
              <li className="flex gap-2">
                <span className="text-[#C9A84C]">—</span>
                <span>[University — pending]</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#C9A84C]">—</span>
                <span>[Law School — pending]</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#C9A84C]">—</span>
                <span>[Called to Bar — NBA — pending]</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#C9A84C]">—</span>
                <span>[Years in practice — pending]</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
