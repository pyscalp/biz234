import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Globe, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary text-stone-300">
      <div className="container mx-auto grid grid-cols-1 gap-12 px-4 py-16 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-1">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-amber-400">
            <Cpu size={28} />
            <span className="text-white">ManusiaPurba</span>
          </Link>
          <p className="mt-4 text-sm text-stone-400">
            Menjelajahi jejak masa lalu untuk memahami masa depan kita.
          </p>
        </div>

        <div>
          <h3 className="font-semibold uppercase tracking-wider text-white">Navigasi</h3>
          <ul className="mt-4 space-y-2">
            <li><Link to="/about" className="hover:text-amber-400">Tentang Kami</Link></li>
            <li><Link to="/services" className="hover:text-amber-400">Layanan</Link></li>
            <li><Link to="/gallery" className="hover:text-amber-400">Galeri</Link></li>
            <li><Link to="/contact" className="hover:text-amber-400">Kontak</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold uppercase tracking-wider text-white">Kontak</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="mt-1 shrink-0" />
              <span>Museum Nasional, Jakarta, Indonesia</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} />
              <a href="tel:+62211234567" className="hover:text-amber-400">+62 21 1234 567</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} />
              <a href="mailto:info@manusiapurba.id" className="hover:text-amber-400">info@manusiapurba.id</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold uppercase tracking-wider text-white">Ikuti Kami</h3>
          <p className="mt-4 text-sm text-stone-400">Dapatkan update terbaru dari penelitian kami.</p>
          <div className="mt-4 flex gap-4">
            <a href="#" aria-label="Website" className="rounded-full bg-slate-700 p-2 text-white hover:bg-primary"><Globe size={20} /></a>
            <a href="#" aria-label="Community" className="rounded-full bg-slate-700 p-2 text-white hover:bg-primary"><Users size={20} /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-700 bg-slate-800 py-6">
        <p className="text-center text-sm text-stone-400">
          © {new Date().getFullYear()} Tentang Manusia Purba. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;