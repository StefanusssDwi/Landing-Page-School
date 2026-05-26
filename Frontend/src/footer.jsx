import { Share2, Phone } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';

function Footer() {
    return (
    <footer className="bg-brand-primary text-white pt-20 pb-10 px-6 md:px-16 font-sans">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
        <div className="md:col-span-6 flex flex-col items-start text-left">
          <h2 className="text-2xl font-serif font-bold tracking-wide mb-4">
            Sekolah ABC Academy
          </h2>
          <p className="text-brand-neutral/80 text-sm md:text-base leading-relaxed max-w-sm mb-6">
            Membentuk hati dan pikiran untuk masa depan melalui keunggulan akademik dan pembentukan karakter yang berintegritas.
          </p>
          {/* Tombol Sosial Media / Aksi Cepat */}
          <div className="flex gap-3">
            <a href="#" className="p-2.5 bg-white/10 hover:bg-white/20 rounded-lg transition text-white border border-white/10">
              <FaInstagram size={18} />
            </a>
            <a href="#" className="p-2.5 bg-white/10 hover:bg-white/20 rounded-lg transition text-white border border-white/10">
              <Share2 size={18} />
            </a>
          </div>
        </div>
        <div className="md:col-span-3 flex flex-col items-start text-left">
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand-secondary mb-4">
            Tautan Cepat
          </h3>
          <ul className="space-y-2.5 text-sm text-brand-neutral/70">
            <li><a href="#" className="hover:text-brand-secondary transition">Kebijakan Privasi</a></li>
            <li><a href="#" className="hover:text-brand-secondary transition">Syarat & Ketentuan</a></li>
            <li><a href="#" className="hover:text-brand-secondary transition">Karir / Lowongan</a></li>
            <li><a href="#" className="hover:text-brand-secondary transition">Hubungi Kami</a></li>
          </ul>
        </div>
        <div className="md:col-span-3 flex flex-col items-start text-left">
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand-secondary mb-4">
            Pendaftaran
          </h3>
          <ul className="space-y-2.5 text-sm text-brand-neutral/70">
            <li><a href="#" className="hover:text-brand-secondary transition">Daftar Sekarang</a></li>
            <li><a href="#" className="hover:text-brand-secondary transition">Bantuan Biaya</a></li>
            <li><a href="#" className="hover:text-brand-secondary transition">Peta Lokasi Kampus</a></li>
            <li><a href="#" className="hover:text-brand-secondary transition">FAQ (Tanya Jawab)</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 max-w-6xl mx-auto pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-brand-neutral/50">
        <p className="text-center md:text-left">
          &copy; 2026 Sekolah ABC Academy. Hak Cipta Dilindungi. Membina Pemimpin Masa Depan.
        </p>
        <div className="flex items-center gap-2 text-brand-secondary font-semibold text-sm">
          <Phone size={14} />
          <span>(0274) 123-4567</span>
        </div>
      </div>
    </footer>
    )
}

export default Footer;