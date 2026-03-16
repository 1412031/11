import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-deep-earth text-soft-white pt-32 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-2">
            <div className="mb-8">
              <span className="text-3xl font-serif italic block">
                Marilena Topalidou
              </span>
              <span className="text-[10px] tracking-[0.4em] uppercase text-muted-green">
                Dermatology & Wellness Sanctuary
              </span>
            </div>
            <p className="max-w-md text-white/60 leading-relaxed mb-10">
              Επαναπροσδιορίζοντας την ιατρική φροντίδα μέσα από το πρίσμα της
              ολιστικής ευεξίας και της απόλυτης επιστημονικής εξειδίκευσης.
            </p>
            <div className="flex gap-6">
              <Link
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-terracotta hover:border-terracotta transition-all"
                href="#"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path>
                </svg>
              </Link>
              <Link
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-terracotta hover:border-terracotta transition-all"
                href="#"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path>
                </svg>
              </Link>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-terracotta mb-8">
              Υπηρεσίες
            </h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li>
                <Link className="hover:text-white transition-colors" href="#clinical">
                  Κλινική Δερματολογία
                </Link>
              </li>
              <li>
                <Link className="hover:text-white transition-colors" href="#aesthetic">
                  Αισθητική Δερματολογία
                </Link>
              </li>
              <li>
                <Link className="hover:text-white transition-colors" href="#surgery">
                  Δερματοχειρουργική
                </Link>
              </li>
              <li>
                <Link className="hover:text-white transition-colors" href="#lasers">
                  Εφαρμογές Laser
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-terracotta mb-8">
              Επικοινωνία
            </h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-xs text-muted-green">
                  location_on
                </span>
                <span>Δ. Δ. Μπλέτσα 5, Κομοτηνή</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-xs text-muted-green">
                  call
                </span>
                <span>25310 33002</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-xs text-muted-green">
                  schedule
                </span>
                <span>Κατόπιν Ραντεβού</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-white/30">
          <p>© 2023 TOPALIDOU MARILENA. Natural Beauty Wisdom.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <Link className="hover:text-white transition-colors" href="#">
              Privacy
            </Link>
            <Link className="hover:text-white transition-colors" href="#">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
