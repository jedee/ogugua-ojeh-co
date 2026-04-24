import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main className="bg-[#FAFAF7] min-h-screen">
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-[#C9A84C] text-sm font-semibold tracking-widest uppercase mb-4">Contact</p>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#1B4332] leading-tight mb-6">
              Let&apos;s talk about your matter
            </h1>
            <p className="text-[#4A6741] leading-relaxed mb-8">
              Initial consultations are available for serious enquiries. Provide your details and we will be in touch within one business day.
            </p>

            <div className="space-y-4 text-sm text-[#4A6741]">
              <div>
                <p className="font-semibold text-[#1B4332] mb-1">Office</p>
                <p>[Address — pending Barr. Ojeh&apos;s response]</p>
              </div>
              <div>
                <p className="font-semibold text-[#1B4332] mb-1">Phone / WhatsApp</p>
                <p>[Phone — pending]</p>
              </div>
              <div>
                <p className="font-semibold text-[#1B4332] mb-1">Email</p>
                <p>[Email — pending]</p>
              </div>
              <div>
                <p className="font-semibold text-[#1B4332] mb-1">Location</p>
                <p>Abuja, Nigeria</p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#1B4332]/10 rounded p-8">
            {sent ? (
              <div className="text-center py-12">
                <span className="text-4xl mb-4 block">✅</span>
                <h3 className="font-serif text-xl font-bold text-[#1B4332] mb-2">Message sent</h3>
                <p className="text-sm text-[#4A6741]">We will be in touch within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-[#1B4332] uppercase tracking-wider block mb-1">Full Name</label>
                  <input required type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    className="w-full border border-[#1B4332]/20 rounded px-4 py-2.5 text-sm bg-[#FAFAF7] focus:outline-none focus:border-[#C9A84C] transition-colors" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#1B4332] uppercase tracking-wider block mb-1">Email Address</label>
                  <input required type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    className="w-full border border-[#1B4332]/20 rounded px-4 py-2.5 text-sm bg-[#FAFAF7] focus:outline-none focus:border-[#C9A84C] transition-colors" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#1B4332] uppercase tracking-wider block mb-1">Phone / WhatsApp</label>
                  <input type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                    className="w-full border border-[#1B4332]/20 rounded px-4 py-2.5 text-sm bg-[#FAFAF7] focus:outline-none focus:border-[#C9A84C] transition-colors" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#1B4332] uppercase tracking-wider block mb-1">How can we help?</label>
                  <textarea required rows={4} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    className="w-full border border-[#1B4332]/20 rounded px-4 py-2.5 text-sm bg-[#FAFAF7] focus:outline-none focus:border-[#C9A84C] transition-colors resize-none" />
                </div>
                <button type="submit"
                  className="w-full py-3 bg-[#1B4332] text-[#FAFAF7] text-sm font-semibold rounded hover:bg-[#2D5C3F] transition-colors">
                  Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
