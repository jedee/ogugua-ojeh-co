import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#1B4332] text-[#FAFAF7]">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        <div>
          <p className="font-serif text-lg font-bold mb-2">
            Ogugua Ojeh <span className="text-[#C9A84C]">&amp;</span> Co.
          </p>
          <p className="text-sm text-[#FAFAF7]/70">Secure what matters.</p>
        </div>
        <nav className="flex flex-col gap-2">
          <p className="text-xs font-semibold text-[#C9A84C] uppercase tracking-wider mb-1">Navigation</p>
          {['Home', 'About', 'Practice Areas', 'The Firm', 'Contact'].map(l => (
            <Link key={l} to={l === 'Home' ? '/' : `/${l.toLowerCase().replace(/ /g, '-')}`}
              className="text-sm text-[#FAFAF7]/70 hover:text-[#C9A84C] transition-colors">
              {l}
            </Link>
          ))}
        </nav>
        <div>
          <p className="text-xs font-semibold text-[#C9A84C] uppercase tracking-wider mb-1">Contact</p>
          <p className="text-sm text-[#FAFAF7]/70">Abuja, Nigeria</p>
          <p className="text-sm text-[#FAFAF7]/70 mt-1">[address pending]</p>
          <p className="text-sm text-[#FAFAF7]/70 mt-1">[phone pending]</p>
        </div>
      </div>
      <div className="border-t border-[#FAFAF7]/10 px-6 py-4 text-center text-xs text-[#FAFAF7]/50">
        &copy; {new Date().getFullYear()} Ogugua Ojeh &amp; Co. All rights reserved.
      </div>
    </footer>
  );
}
