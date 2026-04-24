const areas = [
  {
    title: 'Real Estate & Property Law',
    emoji: '🏛️',
    desc: 'Nigeria\'s property market demands precision — from title verification to development agreements, every step carries risk. We guide clients through acquisitions, leases, and estate planning with a focus on protecting their interests at every stage.',
    points: [
      'Land acquisition and title verification',
      'Development agreements',
      'Lease and tenancy documentation',
      'Succession and estate planning',
    ],
  },
  {
    title: 'Commercial Law',
    emoji: '⚖️',
    desc: 'Sound commercial relationships are built on clear, enforceable contracts. We draft, review, and negotiate commercial agreements that protect your position and support your business objectives.',
    points: [
      'Contract drafting and negotiation',
      'Commercial transactions',
      'Regulatory compliance',
    ],
  },
  {
    title: 'Corporate Advisory',
    emoji: '📋',
    desc: 'Whether you are forming a new entity or navigating complex corporate governance, we provide the structural counsel that keeps your business sound, compliant, and positioned for growth.',
    points: [
      'Business formation and structuring',
      'Governance and board advisory',
      'Mergers and acquisitions support',
    ],
  },
];

export default function PracticeAreas() {
  return (
    <main className="bg-[#FAFAF7] min-h-screen">
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <p className="text-[#C9A84C] text-sm font-semibold tracking-widest uppercase mb-4">What We Do</p>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#1B4332] mb-4">
            Practice Areas
          </h1>
          <p className="text-[#4A6741] max-w-xl mx-auto">
            Three focused pillars of legal expertise serving Abuja&apos;s most demanding clients.
          </p>
        </div>

        <div className="space-y-16">
          {areas.map((a, i) => (
            <div key={a.title} className={`grid md:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'md:grid-flow-col-dense' : ''}`}>
              <div className={i % 2 === 1 ? 'md:col-start-2' : ''}>
                <span className="text-4xl mb-4 block">{a.emoji}</span>
                <h2 className="text-3xl font-serif font-bold text-[#1B4332] mb-4">{a.title}</h2>
                <p className="text-[#4A6741] leading-relaxed mb-6">{a.desc}</p>
                <ul className="space-y-2">
                  {a.points.map(p => (
                    <li key={p} className="flex gap-2 text-sm text-[#4A6741]">
                      <span className="text-[#C9A84C] mt-0.5">›</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`bg-white border border-[#1B4332]/10 rounded p-8 ${i % 2 === 1 ? 'md:col-start-1' : ''}`}>
                <div className="w-full h-40 rounded bg-[#1B4332]/5 flex items-center justify-center">
                  <span className="text-6xl opacity-30">{a.emoji}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
