import { useState } from 'react';
import Background from './assets/background.jpg';
import { GraduationCap, Sparkles, Users2, ArrowRight  } from 'lucide-react';
import jenjangData from './data/jenjang.js';
import alumniData from './data/alumni.js';
import Galeri1 from './assets/galeri1.jpg';
import Galeri2 from './assets/galeri2.jpg';
import Galeri3 from './assets/galeri3.jpg';
import Galeri5 from './assets/galeri5.jpg';



function Home() {
    const [activeTab, setActiveTab] = useState('kb');
    const activeContent = jenjangData.find((item) => item.id === activeTab);

    return (
        <div>
            {/* Hero */}
            <div style={{ backgroundImage: `url(${Background})` }} className="relative bg-cover bg-center min-h-screen flex items-center shadow-md px-6 md:px-16">
                <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-transparent z-10" />
                <div className="relative z-20 max-w-3xl text-brand-neutral">
                    <h1 className='text-4xl md:text-6xl font-bold leading-tight mb-4'>Membina Generasi Pemimpin Masa Depan dalam Iman dan Pengetahuan</h1>
                    <p className='text-lg md:text-xl text-brand-neutral/80 mb-9 max-w-xl'>Temukan komunitas di mana keunggulan akademis bertemu dengan pembentukan spiritual, membentuk hati dan pikiran untuk keabadian.</p>
                    <div className="flex flex-wrap gap-4 py-4">
                        <button className="bg-brand-secondary text-brand-primary font-bold px-6 py-3 rounded transition hover:brightness-110">Jadwalkan Tur Sekolah </button>
                        <button className="border-2 border-white text-white font-bold px-6 py-3 rounded transition hover:bg-white/10">Unduh Brosur Orang Tua</button>
                    </div>
                </div>
            </div>
            {/* Yayasan */}
            <div className='bg-brand-neutral py-24'>
                <h1 className='flex items-center justify-center text-4xl text-brand-primary font-bold tracking-wide underline underline-offset-12 decoration-brand-secondary decoration-4'>Yayasan Sekolah ABC</h1>
                <div className='max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-start py-15'>
                    <div className='flex flex-col items-start text-left'>
                        <div className='p-3 bg-brand-tertiary text-brand-primary rounded-xl mb-6 shadow-lg'>
                            <GraduationCap size={46} />
                        </div>
                        <h1 className='text-2xl text-brand-primary py-8 font-semibold'>Akademik Unggulan</h1>
                        <p className='text-md text-brand-primary'>Kurikulum persiapan perguruan tinggi yang ketat, menantang siswa untuk berpikir kritis dan mengejar kebenaran melalui sudut pandang yang berintegritas.</p>
                    </div>
                    <div className='flex flex-col items-start text-left'>
                        <div className='p-3 bg-brand-tertiary text-brand-primary rounded-lg mb-6 shadow-lg'>
                            <Sparkles size={36} />
                        </div>
                        <h1 className='text-2xl text-brand-primary py-8 font-semibold '>Pertumbuhan Rohani</h1>
                        <p className='text-md text-brand-primary'>Menumbuhkan hubungan pribadi dengan nilai-nilai keimanan melalui pembelajaran harian, teologi yang terintegrasi, dan inisiatif pengabdian masyarakat.</p>
                    </div>
                    <div className='flex flex-col items-start text-left'>
                        <div className='p-3 bg-brand-tertiary text-brand-primary rounded-lg mb-6 shadow-lg'>
                            <Users2 size={36} />
                        </div>
                        <h1 className='text-2xl text-brand-primary py-8 font-semibold'>Komunitas</h1>
                        <p className='text-md text-brand-primary'>Budaya yang berpusat pada kekeluargaan di mana setiap siswa dikenal, dikasihi, dan didukung oleh mentor yang berdedikasi serta rekan sejawat.</p>
                    </div>
                </div>
            </div>
            {/* Tingkatan */}
            <div className='bg-brand-neutral py-20 px-6 md:px-16'>
                <div className='max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center'>
                    <div className='md:col-span-5 flex flex-col space-y-4'>
                        <h2 className='text-3xl md:text-4xl text-brand-primary font-bold leading-tight mb-6'>Pertumbuhan Terarah Untuk Setiap Jenjang</h2>
                        
                        {jenjangData.map((program) => {
                        const isActive = activeTab === program.id;
                        return (
                            <button
                                key={program.id}
                                onClick={() => setActiveTab(program.id)}
                                className={`flex items-center justify-between p-5 text-left transition duration-300 rounded-r-xl cursor-pointer
                                    ${isActive
                                        ? 'border-l-4 border-brand-secondary bg-white shadow-md'
                                        : 'border-l-4 border-transparent hover:bg-white/50'
                                    }`}
                            >
                                <div>
                                    <h3 className='text-lg font-bold text-brand-primary'>{program.title}</h3>
                                    <p className='text-sm text-gray-500 font-medium'>{program.age}</p>
                                </div>
                                <ArrowRight size={18} className={`transition-all duration-300 ${isActive ? 'text-brand-secondary translate-x-1' : 'text-gray-300'}`} />
                            </button>
                        );
                    })}
                    </div>

                    <div className='md:col-span-7 flex justify-center md:justify-end'>
                        <div className='bg-white rounded-2xl shadow-xl border border-brand-tertiary p-6 max-w-lg w-full transition-all duration-500 transform'>
                            <div className='w-full h-64 rounded-xl overflow-hidden mb-6 bg-brand-tertiary flex items-center justify-center'>
                                <img 
                                    src={activeContent.image} 
                                    alt={activeContent.title} 
                                    className='w-full h-full object-cover'
                                />
                            </div>
                            <h3 className='text-2xl text-brand-primary font-bold mb-3'>{activeContent.headline}</h3>
                            <p className='text-base text-gray-600 leading-relaxed'>{activeContent.desc}</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* Galeri */}
            <div className='bg-brand-neutral py-20 px-6 md:px-16'>
                <div className='flex flex-col items-center justify-center text-center max-w-2xl mx-auto mb-16'>
                    <h1 className='text-3xl md:text-4xl font-bold tracking-wide text-brand-primary'>Galeri Sekolah ABC</h1>
                    <p className='pt-4 text-gray-600 text-base md:text-lg leading-relaxed'>Rasakan suasana dinamis di mana ketelitian akademis dan kegembiraan spiritual berdampingan setiap hari.</p>
                </div>
                <div className='max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-[200px] md:auto-rows-[240px]'>
                    <div className='md:col-span-5 md:row-span-2 rounded-2xl overflow-hidden shadow-md group relative'>
                        <img src={Galeri1} alt="Suasana Belajar" className='w-full h-full object-cover group-hover:scale-105 transition duration-500'/>
                    </div>
                    <div className='md:col-span-3 rounded-2xl overflow-hidden shadow-md group relative'>
                        <img src={Galeri2} alt="Kegiatan Belajar" className='w-full h-full object-cover group-hover:scale-105 transtion duration-500' />
                    </div>
                    <div className='md:col-span-3 rounded-2xl overflow-hidden shadow-md group relative'>
                        <img src={Galeri3} alt="Kegiatan Belajar" className='w-full h-full object-cover group-hover:scale-105 transtion duration-500' />
                    </div>
                    <div className='md:col-span-6 rounded-2xl overflow-hidden shadow-md group relative'>
                        <img src={Galeri5} alt="Kegiatan Belajar" className='w-full h-full object-cover group-hover:scale-105 transtion duration-500' />
                    </div>
                </div>
            </div>
            {/* Rekomendasi Alumni */}
            <div className='bg-brand-primary py-20 px-6 md:px-16'>
                <div className='flex items-center justify-center'>
                    <h1 className='text-brand-neutral font-bold text-4xl tracking-wid'>Apa Kata Alumni Kita?</h1>  
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto py-12">
                    {alumniData.map((alumni) => (
                        <div key={alumni.id} className="bg-white p-6 rounded-2xl shadow-md border border-brand-tertiary flex flex-col justify-between">
                        <div>
                            {/* Tanda Kutip Estetik */}
                            <span className="text-4xl text-brand-secondary font-serif font-bold block mb-2">“</span>
                            <p className="text-gray-600 italic text-base leading-relaxed mb-6">
                            {alumni.quote}
                            </p>
                        </div>
                        
                        {/* Profil Alumni di Bagian Bawah Card */}
                        <div className="flex items-center gap-4 pt-4 border-t border-brand-neutral">
                            <div className="w-12 h-12 rounded-full overflow-hidden bg-brand-tertiary">
                            <img src={alumni.image} alt={alumni.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                            <h4 className="font-bold text-brand-primary text-base">{alumni.name}</h4>
                            <p className="text-xs text-brand-secondary font-medium">{alumni.legacy}</p>
                            <p className="text-xs text-gray-400 mt-0.5">{alumni.currentStatus}</p>
                            </div>
                        </div>
                        </div>
                    ))}
                </div>
            </div>
            {/* Perjalanan */}
            <div className='bg-brand-neutral py-20 px-6 md:px-16'>
                <div className='flex items-center justify-center text-center max-w-2xl mx-auto mb-16'>
                    <h1 className='text-4xl font-bold text-brand-primary tracking-wide underline underline-offset-12 decoration-brand-secondary decoration-4'>Perjalanan Anda ke Sekolah ABC</h1>
                </div>
                <div className='max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 relative'>
                    <div className='hidden md:block absolute top-7 left-16 right-16 h-px bg-gray-200 z-0' />
                        <div className='flex flex-col items-center text-center relative z-10'>
                            <div className='w-14 h-14 bg-white border-2 border-brand-secondary text-brand-primary font-bold flex items-center justify-center rounded-xl shadow-md mb-6'>
                                1
                            </div>
                            <h3 className='text-xl text-brand-primary font-bold mb-3'>Cari Tahu</h3>
                            <p className='text-sm text-gray-500 leading-relaxed max-w-xs'>Isi formulir pertanyaan cepat kami untuk menerima brosur digital dan paket informasi pendaftaran.</p>
                        </div>
                        <div className='flex flex-col items-center text-center relative z-10'>
                            <div className='w-14 h-14 bg-white border-2 border-brand-secondary text-brand-primary font-bold flex items-center justify-center rounded-xl shadow-md mb-6'>
                                2
                            </div>
                            <h3 className='text-xl text-brand-primary font-bold mb-3'>Kunjungi</h3>
                            <p className='text-sm text-gray-500 leading-relaxed max-w-xs'>Jadwalkan kunjungan langsung atau tur privat untuk melihat komunitas dan kurikulum kami secara langsung.</p>
                        </div>
                        <div className='flex flex-col items-center text-center relative z-10'>
                            <div className='w-14 h-14 bg-brand-primary text-brand-neutral font-bold flex items-center justify-center rounded-xl shadow-md mb-6'>
                                3
                            </div>
                            <h3 className='text-xl text-brand-primary font-bold mb-3'>Daftar</h3>
                            <p className='text-sm text-gray-500 leading-relaxed max-w-xs'>Kirimkan formulir pendaftaran Anda dan bergabunglah dengan keluarga besar Sekolah ABC untuk tahun ajaran mendatang.</p>
                        </div>
                </div>
            </div>
            {/* Request Informasi */}
            <div className='bg-brand-neutral/20 py-20 px-6 md:px-16'>
                {/* Kartu Putih Utama */}
                <div className='bg-white border border-brand-tertiary rounded-2xl p-8 md:p-16 shadow-xl max-w-4xl mx-auto'>
                    {/* Kepala Form (Header) */}
                    <div className='flex flex-col text-center items-center justify-center mb-10'>
                        <h2 className='text-3xl md:text-4xl font-serif font-bold text-brand-primary tracking-wide'>
                            Permintaan Informasi
                        </h2>
                        <p className='mt-2 text-sm md:text-base text-gray-500 max-w-md leading-relaxed'>
                            Ambil langkah pertama untuk menjadi bagian dari keluarga besar Sekolah ABC hari ini.
                        </p>
                    </div>
                    {/* Form Elemen */}
                    <form className='space-y-6' onSubmit={(e) => e.preventDefault()}>
                        {/* Grid Kontainer Input - Otomatis 1 kolom di HP, 2 kolom di Desktop */}
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                            {/* Input 1: Nama Orang Tua */}
                            <div className='flex flex-col space-y-2 text-left'>
                                <label className='text-xs font-bold uppercase tracking-wider text-brand-primary'>
                                    Nama Orang Tua
                                </label>
                                <input 
                                    type="text" 
                                    placeholder="John Doe" 
                                    className='w-full border border-gray-400 bg-white text-brand-primary px-4 py-3 rounded-md shadow-xs focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary transition'
                                />
                            </div>
                            {/* Input 2: Alamat Email */}
                            <div className='flex flex-col space-y-2 text-left'>
                                <label className='text-xs font-bold uppercase tracking-wider text-brand-primary'>
                                    Alamat Email
                                </label>
                                <input 
                                    type="email" 
                                    placeholder="john@example.com" 
                                    className='w-full border border-gray-400 bg-white text-brand-primary px-4 py-3 rounded-md shadow-xs focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary transition'
                                />
                            </div>
                            {/* Input 3: Jenjang yang Diminati (Dropdown) */}
                            <div className='flex flex-col space-y-2 text-left'>
                                <label className='text-xs font-bold uppercase tracking-wider text-brand-primary'>
                                    Jenjang yang Diminati
                                </label>
                                <select className='w-full border border-gray-400 bg-white text-brand-primary px-4 py-3 rounded-md shadow-xs focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary transition appearance-none cursor-pointer'>
                                    <option value="">Pilih Jenjang</option>
                                    <option value="kb">Kelompok Bermain (KB)</option>
                                    <option value="tk">Taman Kanak-Kanak (TK)</option>
                                    <option value="sd">Sekolah Dasar (SD)</option>
                                    <option value="smp">Sekolah Menengah Pertama (SMP)</option>
                                </select>
                            </div>
                            {/* Input 4: Perkiraan Tahun Masuk (Dropdown) */}
                            <div className='flex flex-col space-y-2 text-left'>
                                <label className='text-xs font-bold uppercase tracking-wider text-brand-primary'>
                                    Perkiraan Tahun Masuk
                                </label>
                                <select className='w-full border border-gray-400 bg-white text-brand-primary px-4 py-3 rounded-md shadow-xs focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary transition appearance-none cursor-pointer'>
                                    <option value="2026-2027">2026-2027</option>
                                    <option value="2027-2028">2027-2028</option>
                                </select>
                            </div>

                        </div>
                        {/* Tombol Submit di Tengah */}
                        <div className='flex justify-center pt-6'>
                            <button 
                                type="submit" 
                                className='bg-brand-primary text-white text-sm font-bold uppercase tracking-wider px-10 py-3.5 rounded-lg shadow-md hover:bg-opacity-95 transition duration-300 cursor-pointer'
                            >
                                Kirim Permintaan
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Home;