function Navbar() {
    return (
        <div className="bg-brand-neutral flex items-center justify-between p-8">
            <p className="items-start justify-start ml-8 text-brand-primary font-bold text-2xl">Sekolah ABC</p>
            <ul className="flex gap-5 text-xl font-semibold text-brand-primary">
                <li className="transition-all hover:underline underline-offset-3 decoration-brand-secondary cursor-pointer">About</li>
                <li className="transition-all hover:underline underline-offset-3 decoration-brand-secondary cursor-pointer">Akademik</li>
                <li className="transition-all hover:underline underline-offset-3 decoration-brand-secondary cursor-pointer">Galeri</li>
                <li className="transition-all hover:underline underline-offset-3 decoration-brand-secondary cursor-pointer">Kontak</li>
            </ul>
            <div className="bg-brand-primary p-4 mr-8 rounded-lg shadow-md transition-all hover:shadow-lg cursor-pointer">
                <a className="font-semibold text-brand-neutral">Daftar Sekarang</a>
            </div>
        </div>
    )
}

export default Navbar;