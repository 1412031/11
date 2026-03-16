import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import WaveDivider from "@/components/WaveDivider";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section
          className="relative min-h-screen flex items-center pt-32 pb-24 overflow-hidden"
          id="wellness-path"
        >
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 z-10">
              <div className="inline-block px-4 py-1 border border-muted-green rounded-full text-sage text-xs uppercase tracking-[0.2em] mb-8 font-bold">
                Φυσική Αναγέννηση
              </div>
              <h1 className="text-6xl md:text-8xl font-serif text-deep-earth leading-[1.05] mb-8">
                Αρμονία <br />
                <span className="italic text-terracotta">του Δέρματος</span>
              </h1>
              <p className="text-xl text-deep-earth/80 mb-12 leading-relaxed max-w-xl font-light">
                Πιστεύουμε στην ολιστική προσέγγιση της ομορφιάς. Εκεί όπου η
                ιατρική ακρίβεια συναντά τη γαλήνη της φύσης, δημιουργώντας το
                ιδανικό περιβάλλον για την ανάπλαση του εαυτού σας.
              </p>
              <div className="flex flex-wrap gap-8 items-center">
                <a
                  className="bg-sage text-white px-10 py-5 rounded-full font-medium hover:bg-terracotta transition-all duration-500 text-sm tracking-widest uppercase"
                  href="#connect"
                >
                  Κλειστε Ραντεβου
                </a>
                <a
                  className="group flex items-center gap-3 text-sm tracking-widest uppercase font-bold text-deep-earth"
                  href="#clinical"
                >
                  Οι Υπηρεσιες μας
                  <span className="material-symbols-outlined transition-transform group-hover:translate-x-2">
                    east
                  </span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-6 relative">
              <div className="organic-shape w-full aspect-[4/5] bg-warm-grey overflow-hidden relative shadow-2xl">
                <img
                  alt="Tranquil wellness"
                  className="w-full h-full object-cover opacity-90 mix-blend-multiply"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDctnXaHAOI6AutuZgFQNjhtKQcylKtg4ITl--o6RcVINS8Ja8HL9b0PSrHqRJKrB-Yikc5bOrtVcBPTGlekCzoMjfFelUisSNNy7SkcWYaVSpakZUt1yRewQ68KeP_xepZysRqBU61MgCPHyauFuUejK9khoZAFPYNHD8jgwxZYk4uU6X8Celr2-TynS6FYSMb7q2CN8KuXBoFL4-wrYRhXszEhdz_t4rtE446c1nrCt8SDCJu3xHganARxJb-TzFmp1ls0dIk0HwB"
                />
              </div>
              <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-terracotta rounded-full opacity-10 blur-3xl"></div>
            </div>
          </div>
        </section>

        {/* Clinical Dermatology */}
        <section className="relative py-32 bg-warm-grey/30" id="clinical">
          <WaveDivider fillColor="var(--soft-white)" />
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-20 items-start">
              <div className="lg:w-1/3 sticky top-32">
                <div className="inline-block px-4 py-1 bg-sage/10 text-sage border border-sage/20 rounded-full text-[10px] uppercase tracking-[0.2em] mb-6 font-bold">
                  Clinical Excellence
                </div>
                <h2 className="text-4xl md:text-5xl font-serif mb-8 text-deep-earth leading-tight">
                  Κλινική <br />
                  <span className="italic text-sage">Δερματολογία</span>
                  <br />& Αφροδισιολογία
                </h2>
                <p className="text-lg text-deep-earth/60 leading-relaxed mb-10">
                  Η υγεία του δέρματος αποτελεί τον θεμέλιο λίθο της ομορφιάς.
                  Παρέχουμε εξειδικευμένες διαγνωστικές και θεραπευτικές
                  υπηρεσίες με απόλυτη επιστημονική συνέπεια και σεβασμό.
                </p>
              </div>
              <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
                <ServiceCard
                  icon="face_6"
                  title="Θεραπεία Ακμής"
                  description="Ολιστική αντιμετώπιση της ακμής σε εφήβους και ενήλικες. Στοχευμένες θεραπείες για καθαρό και υγιές δέρμα."
                />
                <ServiceCard
                  icon="healing"
                  title="Ψωρίαση & Έκζεμα"
                  description="Εξειδικευμένη διαχείριση χρόνιων ιδιοπαθών παθήσεων. Εστιάζουμε στη βελτίωση της ποιότητας ζωής του ασθενούς."
                />
                <ServiceCard
                  icon="microbiology"
                  title="Θεραπεία Μυκητιάσεων"
                  description="Έγκυρη διάγνωση και στοχευμένη θεραπεία για μυκητιάσεις δέρματος, τριχωτού της κεφαλής και ονύχων."
                />
                <ServiceCard
                  icon="ac_unit"
                  title="Κρυοθεραπεία"
                  description="Αποτελεσματική αντιμετώπιση για μυρμηκιές, κονδυλώματα και ακτινικές κερατιάσεις με τη χρήση υγρού αζώτου."
                />
                <ServiceCard
                  icon="health_and_safety"
                  title="Αφροδισιολογία"
                  description="Πλήρης έλεγχος και διακριτική αντιμετώπιση σεξουαλικώς μεταδιδόμενων νοσημάτων και κονδυλωμάτων."
                />
                <ServiceCard
                  icon="grid_view"
                  title="Δερματοσκόπηση"
                  description="Λεπτομερής έλεγχος και χαρτογράφηση σπίλων (ελιών) για την έγκαιρη πρόληψη και διάγνωση του καρκίνου του δέρματος."
                />
              </div>
            </div>
          </div>
        </section>

        {/* Aesthetic Dermatology */}
        <section className="relative py-32 bg-white" id="aesthetic">
          <WaveDivider fillColor="rgba(242, 241, 238, 0.3)" height="30px" flip />
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-20 text-center">
              <span className="text-terracotta font-bold tracking-[0.4em] uppercase text-xs mb-4 block">
                Aesthetic Renewal
              </span>
              <h2 className="text-4xl md:text-5xl font-serif mb-6 text-deep-earth">
                Αισθητική <span className="italic text-sage">Δερματολογία</span>
                <br />& Αντιγήρανση
              </h2>
              <p className="text-lg text-deep-earth/70 max-w-2xl mx-auto">
                Θεραπείες σχεδιασμένες να αναδεικνύουν τη φυσική σας λάμψη,
                χρησιμοποιώντας μεθόδους που σέβονται τη βιολογία του προσώπου
                και του σώματος.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[300px] md:auto-rows-[340px]">
              {/* Botox */}
              <div className="group relative rounded-[40px] overflow-hidden bg-warm-grey hover-lift shadow-sm border border-muted-green/10 sm:col-span-2 sm:row-span-2 h-full">
                <img
                  alt="Botox Therapy"
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/gg/AMW1TPoBhuWR6pf1NnSuXzuDwHpOEMiVcc93wMJevSyWqNis4icr65OCw8t4pZNYtRMBNhaoRq4_c7YYQqXWt5TAh9NLMB8tMTGnkGA-tf8FiPYUMM5LNXiRkHsdHjvTY7-VhVi_jYR1iHOy7UaE6unPQiFZGsCsBVSlapmZyAQqgMx0Pu5ILA2S=s1024-rj-mp2"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4a4a44]/95 via-[#4a4a44]/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 w-full z-10">
                  <h3 className="text-3xl font-serif mb-3 text-white">
                    BOTOX
                    <br />
                    <span className="italic text-muted-green">Αντιγήρανση</span>
                  </h3>
                  <p className="text-white/90 text-sm font-light leading-relaxed max-w-sm">
                    Η πλέον αποτελεσματική μέθοδος για την πρόληψη και λείανση
                    ρυτίδων.
                  </p>
                </div>
              </div>
              {/* Fillers */}
              <div className="group relative rounded-[40px] overflow-hidden bg-warm-grey hover-lift shadow-sm border border-muted-green/10 h-full">
                <img
                  alt="Fillers Therapy"
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtKn4DrJwCMm7ul1mPUxgAagHrJhGTM_2Xi20-JP7axK7dVVy0dS03dXO8-YVzcKdX5HSS8mnHYHu1aDrhc5kQGcpLks-rlN9F-Jvrn0DlptDB2my1uXMCw5LvPAtyVj0AvowXDjKQfFVVc4U8kVRgOqB2-epEGU44VSLlshMZi4_na4rAmWJiukU9y_pwx8YnVzP9wU84-ZzjE32SAhJb5Mt3-MJ0AoaV5XVySVA-LWvVnFb3jxzff1I6avrdCuVjJ7g-U8UorMkZ"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4a4a44]/95 via-[#4a4a44]/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6 w-full z-10">
                  <h3 className="text-2xl font-serif mb-2 text-white">
                    Fillers <br />
                    <span className="text-sm italic text-muted-green">
                      Υαλουρονικό Οξύ
                    </span>
                  </h3>
                  <p className="text-white/90 text-sm font-light leading-relaxed">
                    Επαναφορά όγκου, σμίλευση χαρακτηριστικών προσώπου, βελτίωση
                    περιγράμματος και βαθιά ενυδάτωση.
                  </p>
                </div>
              </div>
              {/* PRP */}
              <div className="group relative rounded-[40px] overflow-hidden bg-warm-grey hover-lift shadow-sm border border-muted-green/10 h-full">
                <img
                  alt="PRP Therapy"
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuARsAwJn-U3Liv-6hWz-3Uxt5mkwkJiD-hn64tRpzdb8bKGWclp6d5gAL6TIBGKD8m-BiEUHWv9NAgQEQ8B9HB6_sEcMVc5GQCp156kSGYTvNg64LBwNmr7GKkPWFf-K63j7AR2oGZUC30n9zejH6JNLmVGxOJ7WX4t1CL4Ua4jUB5Msxhn6ntEuoZcJKVdLNRGAzkgsCYkdf6TJFwTTz7avDEJ9cdGGccryqwQnjLcAtNXISK5TlxqIcvfvRygFE2-v0pFBRQ69AM"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4a4a44]/95 via-[#4a4a44]/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6 w-full z-10">
                  <h3 className="text-2xl font-serif mb-2 text-white">
                    PRP <br />
                    <span className="text-sm italic text-muted-green">
                      Αυτόλογη Μεσοθεραπεία
                    </span>
                  </h3>
                  <p className="text-white/90 text-sm font-light leading-relaxed">
                    Φυσική κυτταρική ανάπλαση μέσω των δικών σας μηχανισμών.
                  </p>
                </div>
              </div>
              {/* Mesotherapy */}
              <div className="group relative rounded-[40px] overflow-hidden bg-warm-grey hover-lift shadow-sm border border-muted-green/10 h-full">
                <img
                  alt="Mesotherapy"
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                  src="https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?auto=format&fit=crop&q=80&w=1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4a4a44]/95 via-[#4a4a44]/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6 w-full z-10">
                  <h3 className="text-2xl font-serif mb-2 text-white">
                    Mesotherapy <br />
                    <span className="text-sm italic text-muted-green">
                      Ενέσιμη & Microneedling
                    </span>
                  </h3>
                  <p className="text-white/90 text-sm font-light leading-relaxed">
                    Έγχυση πολύτιμων βιταμινών, αμινοξέων και πεπτιδίων.
                  </p>
                </div>
              </div>
              {/* Peeling */}
              <div className="group relative rounded-[40px] overflow-hidden bg-warm-grey hover-lift shadow-sm border border-muted-green/10 h-full">
                <img
                  alt="Peeling"
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBi9xCCbNlL0_NIwCKje6Uf9pSuaB99_kiwV0euAJQ1MLJldnG7bshHpcBUoCGrtd0TsFtX4Xhz_J99vOG73pb0ICmfpkFOQ_gO_y6kqP6HDEqVFDNZ8b5qneRRXsJ48DnAcfNOB9KGC_9t_5S_W1GhCcAGa1G9LPDfGHVSoV6YyXXlBfRnAjqR2goribGy-bjoieTBcrkQ2XGyfmoqLuh8RuPyorxjgtcRVebe1OpL9tAo-Y1kjK6gDU3Oo8sqJXgHxDp9l1PENFw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4a4a44]/95 via-[#4a4a44]/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6 w-full z-10">
                  <h3 className="text-2xl font-serif mb-2 text-white">
                    Καθαρισμός <br />
                    <span className="text-sm italic text-muted-green">
                      & Peeling
                    </span>
                  </h3>
                  <p className="text-white/90 text-sm font-light leading-relaxed">
                    Απομάκρυνση νεκρών κυττάρων και βελτίωση της υφής.
                  </p>
                </div>
              </div>
              {/* Dermabrasion */}
              <div className="group relative rounded-[40px] overflow-hidden bg-warm-grey hover-lift shadow-sm border border-muted-green/10 sm:col-span-2 h-full">
                <img
                  alt="Dermabrasion"
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBg5eYlMKLwBCTi_WE1JjfUGQ44a5dHUpiR5voC1wgQX_Lvs1dKX_O8DPthJkIqfVNgvuu2aiNXYzBay7XZFyP1WTJnlScQ6aqY7mTsYDJKhrk_QRJNQrwDve-_oerA0jIhlGLurUvwQLpGwVYDLeFSbF27_Zk81HZ57CpIEtGN0zcL7fnX96T4_JMCWKeTpKlmbF-ZttzLmiorJI3VLIGQyY7VY4Gq7GU0Uassphby2IJE9o4c_MS20nXxI68t4GNAuhpS5z-Bogo"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4a4a44]/95 via-[#4a4a44]/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 w-full z-10 sm:w-2/3">
                  <h3 className="text-2xl font-serif mb-2 text-white">
                    Δερμοαπόξεση <br />
                    <span className="text-sm italic text-muted-green">
                      & Υδροδερμοαπόξεση
                    </span>
                  </h3>
                  <p className="text-white/90 text-sm font-light leading-relaxed">
                    Βαθύς καθαρισμός με μικροκρυστάλλους για άμεσα λαμπερό δέρμα
                    και ανανέωση της επιδερμίδας.
                  </p>
                </div>
              </div>
              {/* Tattoo removal */}
              <div className="group relative rounded-[40px] overflow-hidden bg-warm-grey hover-lift shadow-sm border border-muted-green/10 sm:col-span-2 h-full">
                <img
                  alt="Tattoo removal"
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8r7scrN14qafEFQwKYPH1X4HZj4rF1D9XI6SdqlreMTjSzlOjDBA5KO6VK7TPpDDriNq9lwU_boY9HgcUKW__N_nuveURe_jKPvll_kGJUKvIN4wOFHgyQQASvFHPFRzxOCDS0QSuYaCepXaa5_ThE-dScnPN-uBTtm5MNm4YIC4v1IgN6H77dYaZerkibFEEqgH-gP7EtnJpvGtMkl1bHzHKNUsMJP7xv7UL3xC1XXzbz1CWif345TTxQKqCfCo6JBlac8UL-R4"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4a4a44]/95 via-[#4a4a44]/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 w-full z-10 sm:w-2/3">
                  <h3 className="text-2xl font-serif mb-2 text-white">
                    Αφαίρεση Τατουάζ
                  </h3>
                  <p className="text-white/90 text-sm font-light leading-relaxed">
                    Ασφαλής και αποτελεσματική αφαίρεση ανεπιθύμητων τατουάζ με
                    χρήση εξειδικευμένων laser συστημάτων που διασπούν τη
                    χρωστική χωρίς να αφήνουν σημάδια.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* surgery */}
        <section className="relative py-32 bg-warm-grey/50" id="surgery">
          <WaveDivider fillColor="white" />
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <div className="lg:w-1/3">
                <span className="text-terracotta font-bold tracking-[0.4em] uppercase text-xs mb-4 block">
                  Surgical Precision
                </span>
                <h2 className="text-4xl md:text-5xl font-serif mb-6 text-deep-earth">
                  <span className="italic text-terracotta">Δερματο-</span>
                  <br />
                  χειρουργική
                </h2>
                <p className="text-deep-earth/70 leading-relaxed mb-8">
                  Μικροεπεμβάσεις που εκτελούνται υπό τοπική αναισθησία στο
                  ασφαλές και αποστειρωμένο περιβάλλον του ιατρείου μας,
                  αποσκοπώντας τόσο στο άριστο ιατρικό όσο και στο βέλτιστο
                  αισθητικό αποτέλεσμα.
                </p>
                <a
                  href="#connect"
                  className="inline-flex items-center gap-2 text-sm uppercase tracking-widest font-bold text-sage hover:text-terracotta transition-colors group"
                >
                  Προγραμματιστε ραντεβου
                  <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">
                    east
                  </span>
                </a>
              </div>
              <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Biopsies */}
                <div className="bg-white p-8 rounded-[40px] shadow-sm hover:shadow-xl hover-lift transition-all border border-transparent hover:border-sage/50 text-center flex flex-col items-center">
                  <div className="w-16 h-16 bg-soft-white rounded-full flex items-center justify-center mb-6 text-sage border border-warm-grey shadow-inner">
                    <span className="material-symbols-outlined text-2xl">
                      biotech
                    </span>
                  </div>
                  <h4 className="text-xl font-serif mb-4 text-deep-earth">
                    Βιοψίες
                  </h4>
                  <p className="text-sm text-deep-earth/70 leading-relaxed">
                    Διαγνωστική λήψη μικρού ιστού για ιστολογική εξέταση και
                    ακριβή διάγνωση.
                  </p>
                </div>
                {/* Lesion Removal */}
                <div className="bg-white p-8 rounded-[40px] shadow-sm hover:shadow-xl hover-lift transition-all border border-transparent hover:border-sage/50 text-center flex flex-col items-center">
                  <div className="w-16 h-16 bg-soft-white rounded-full flex items-center justify-center mb-6 text-sage border border-warm-grey shadow-inner">
                    <span className="material-symbols-outlined text-2xl">
                      content_cut
                    </span>
                  </div>
                  <h4 className="text-xl font-serif mb-4 text-deep-earth">
                    Αφαίρεση Βλαβών
                  </h4>
                  <p className="text-sm text-deep-earth/70 leading-relaxed">
                    Επεμβατική αφαίρεση κυστών, λιπωμάτων, θηλωμάτων και καλοηθώ
                    όγκων.
                  </p>
                </div>
                {/* Mole Removal */}
                <div className="bg-white p-8 rounded-[40px] shadow-sm hover:shadow-xl hover-lift transition-all border border-transparent hover:border-sage/50 text-center flex flex-col items-center">
                  <div className="w-16 h-16 bg-soft-white rounded-full flex items-center justify-center mb-6 text-sage border border-warm-grey shadow-inner">
                    <span className="material-symbols-outlined text-2xl">
                      lens_blur
                    </span>
                  </div>
                  <h4 className="text-xl font-serif mb-4 text-deep-earth">
                    Αφαίρεση Ελιάς
                  </h4>
                  <p className="text-sm text-deep-earth/70 leading-relaxed">
                    Χειρουργική αφαίρεση σπίλων (ελιών) για ιατρικούς-προληπτικούς
                    ή αισθητικούς λόγους.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Lasers & Equipment */}
        <section className="relative overflow-hidden bg-white" id="lasers">
          <WaveDivider
            fillColor="rgba(242, 241, 238, 0.5)"
            height="30px"
            flip
          />

          {/* Ambient glow orbs */}
          <div
            className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(204, 132, 103, 0.1) 0%, transparent 70%)",
              filter: "blur(60px)",
            }}
          ></div>
          <div
            className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(125, 139, 122, 0.12) 0%, transparent 70%)",
              filter: "blur(80px)",
            }}
          ></div>

          <div className="max-w-7xl mx-auto px-6 relative z-10 py-24">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-10">
              <div>
                <span className="inline-block px-4 py-1 border border-terracotta/40 rounded-full text-terracotta text-[10px] uppercase tracking-[0.3em] mb-6 font-bold">
                  Advanced Technology
                </span>
                <h2 className="text-5xl md:text-7xl font-serif text-deep-earth leading-[1.05]">
                  Εφαρμογές
                  <span className="italic text-terracotta"> Laser</span>
                  <br />
                  <span className="font-light text-deep-earth/40 text-[0.65em]">
                    & Μηχανημάτων
                  </span>
                </h2>
              </div>
              <p className="text-deep-earth/50 max-w-sm leading-relaxed lg:text-right text-sm">
                Επενδύουμε στις πλέον εξελιγμένες ιατρικές τεχνολογίες
                παγκοσμίως, εξασφαλίζοντας κορυφαία αποτελέσματα με τη μέγιστη
                ασφάλεια και άνεση.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-auto">
              {/* Laser 1 */}
              <div
                className="lg:row-span-2 group relative rounded-[36px] overflow-hidden hover-lift bg-white border border-terracotta/20 shadow-sm min-h-[360px]"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-[36px]"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 30%, rgba(204, 132, 103, 0.08) 0%, transparent 70%)",
                  }}
                ></div>
                <div className="relative z-10 p-10 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between mb-8">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-terracotta/10 border border-terracotta/20">
                        <span className="material-symbols-outlined text-2xl text-terracotta">
                          flare
                        </span>
                      </div>
                      <span className="text-5xl font-serif text-terracotta/10 font-bold leading-none">
                        01
                      </span>
                    </div>
                    <h4 className="text-2xl font-serif text-deep-earth mb-3 leading-snug">
                      Αποτρίχωση & Κηλίδες
                    </h4>
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] mb-6 text-terracotta">
                      Laser Αλεξανδρίτη — Cynosure Elite+
                    </div>
                    <p className="text-sm leading-relaxed text-deep-earth/60">
                      Οριστική laser αποτρίχωση και αφαίρεση μελαγχρωματικών
                      κηλίδων (πανάδων) με την κορυφαία αμερικάνικη πλατφόρμα της
                      αγοράς.
                    </p>
                  </div>
                  <div className="mt-10 pt-8 border-t border-terracotta/10">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-deep-earth/30">
                      Προτεινόμενη θεραπεία
                    </span>
                  </div>
                </div>
              </div>
              {/* Laser 2 */}
              <div className="group relative rounded-[36px] overflow-hidden hover-lift p-8 bg-white border border-muted-green/10 shadow-sm min-h-[200px]">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-muted-green/5"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-muted-green/10 border border-muted-green/20">
                      <span className="material-symbols-outlined text-xl text-muted-green">
                        waves
                      </span>
                    </div>
                    <span className="text-4xl font-serif text-deep-earth/5 font-bold">
                      02
                    </span>
                  </div>
                  <h4 className="text-xl font-serif text-deep-earth mb-2 leading-snug">
                    Ουλές, Ραγάδες & Ανάπλαση
                  </h4>
                  <div className="text-[10px] font-bold uppercase tracking-[0.15em] mb-4 text-muted-green">
                    Fractional Laser CO₂
                  </div>
                  <p className="text-sm leading-relaxed text-deep-earth/60">
                    Βαθιά ανάπλαση, λείανση ουλών ακμής ή μετεγχειρητικών και
                    αισθητή μείωση ραγάδων σώματος.
                  </p>
                </div>
              </div>
              {/* Laser 3 */}
              <div className="group relative rounded-[36px] overflow-hidden hover-lift p-8 bg-white border border-muted-green/10 shadow-sm min-h-[200px]">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-muted-green/5"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-muted-green/10 border border-muted-green/20">
                      <span className="material-symbols-outlined text-xl text-muted-green">
                        device_hub
                      </span>
                    </div>
                    <span className="text-4xl font-serif text-deep-earth/5 font-bold">
                      03
                    </span>
                  </div>
                  <h4 className="text-xl font-serif text-deep-earth mb-2 leading-snug">
                    Ευρυαγγείες
                  </h4>
                  <div className="text-[10px] font-bold uppercase tracking-[0.15em] mb-4 text-muted-green">
                    Laser Nd:YAG
                  </div>
                  <p className="text-sm leading-relaxed text-deep-earth/60">
                    Ασφαλής και ανώδυνη εξάλειψη αγγειακών βλαβών και εντόνων
                    ευρυαγγειών προσώπου & κάτω άκρων.
                  </p>
                </div>
              </div>
              {/* Laser 4 */}
              <div className="group relative rounded-[36px] overflow-hidden hover-lift p-8 bg-white border border-terracotta/10 shadow-sm min-h-[200px]">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-terracotta/5"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-terracotta/10 border border-terracotta/20">
                      <span className="material-symbols-outlined text-xl text-terracotta">
                        auto_awesome
                      </span>
                    </div>
                    <span className="text-4xl font-serif text-deep-earth/5 font-bold">
                      04
                    </span>
                  </div>
                  <h4 className="text-xl font-serif text-deep-earth mb-2 leading-snug">
                    Σύσφιγξη & Κυτταρίτιδα
                  </h4>
                  <div className="text-[10px] font-bold uppercase tracking-[0.15em] mb-4 text-terracotta">
                    Ραδιοσυχνότητες Venus Legacy
                  </div>
                  <p className="text-sm leading-relaxed text-deep-earth/60">
                    Μη επεμβατική γλυπτική σώματος με τεχνολογία 4D. Άμεσα
                    αποτελέσματα στη σύσφιξη και λείανση.
                  </p>
                </div>
              </div>
              {/* Laser 5 */}
              <div className="group relative rounded-[36px] overflow-hidden hover-lift p-8 bg-white border border-muted-green/10 shadow-sm min-h-[200px]">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-muted-green/5"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-muted-green/10 border border-muted-green/20">
                      <span className="material-symbols-outlined text-xl text-muted-green">
                        severe_cold
                      </span>
                    </div>
                    <span className="text-4xl font-serif text-deep-earth/5 font-bold">
                      05
                    </span>
                  </div>
                  <h4 className="text-xl font-serif text-deep-earth mb-2 leading-snug">
                    Λιπόλυση
                  </h4>
                  <div className="text-[10px] font-bold uppercase tracking-[0.15em] mb-4 text-muted-green">
                    Κρυολιπόλυση
                  </div>
                  <p className="text-sm leading-relaxed text-deep-earth/60">
                    Στοχευμένη καταστροφή λιποκυττάρων μέσω ελεγχόμενου ψύχους,
                    για την οριστική αντιμετώπιση τοπικού πάχους.
                  </p>
                </div>
              </div>
              {/* Laser 6 */}
              <div className="md:col-span-2 lg:col-span-1 group relative rounded-[36px] overflow-hidden hover-lift p-8 bg-white border border-terracotta/10 shadow-sm min-h-[200px]">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-terracotta/5"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-terracotta/10 border border-terracotta/20">
                      <span className="material-symbols-outlined text-xl text-terracotta">
                        settings_input_composite
                      </span>
                    </div>
                    <span className="text-4xl font-serif text-deep-earth/5 font-bold">
                      06
                    </span>
                  </div>
                  <h4 className="text-xl font-serif text-deep-earth mb-2 leading-snug">
                    Ανάπλαση Προσώπου
                  </h4>
                  <div className="text-[10px] font-bold uppercase tracking-[0.15em] mb-4 text-terracotta">
                    Fractional RF Microneedling
                  </div>
                  <p className="text-sm leading-relaxed text-deep-earth/60">
                    Συνδυάζει τη μηχανική διέγερση microneedling με τη θερμική
                    ενέργεια ραδιοσυχνοτήτων για ισχυρό lifting effect.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Doctor */}
        <section className="relative py-32 bg-[#fafafa]" id="the-healer">
          <WaveDivider fillColor="white" />
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
              <div className="col-span-12 lg:col-span-5 relative">
                <div className="rounded-[80px] overflow-hidden shadow-2xl hover:grayscale-0 transition-all duration-1000 border-8 border-white">
                  <img
                    alt="Marilena Topalidou"
                    className="w-full h-full object-cover aspect-[4/5]"
                    src="https://scontent.fskg5-2.fna.fbcdn.net/v/t39.30808-6/305223558_421388563315026_8517896941040979623_n.jpg?ccb=1-7&_nc_sid=1d70fc&_nc_ohc=-4hY-J5xsvcQ7kNvwGzx1gn&_nc_oc=AdlwRDeHklJWaQGpKf8iEMBIASDhYNsd22YwBVe3xZAIk3GX9CxF-Qh63hPsBiPWiE0&_nc_zt=23&_nc_ht=scontent.fskg5-2.fna&_nc_gid=at3YVPJiI1jcee8bIHg4bg&_nc_ss=8&oh=00_Afykjr7L6LkyEUgsLkgRzTaN-UcecqjMuj6O0GwUQ8neNQ&oe=69BB375F"
                  />
                </div>
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-muted-green/20 rounded-full -z-10"></div>
              </div>
              <div className="col-span-12 lg:col-span-7">
                <span className="text-terracotta font-bold tracking-[0.4em] uppercase text-xs mb-6 block">
                  The Person Behind
                </span>
                <h2 className="text-5xl md:text-6xl font-serif mb-8 text-deep-earth">
                  Μαριλένα Τοπαλίδου{" "}
                  <span className="text-2xl font-light italic block md:inline text-sage">
                    (MD, MSc)
                  </span>
                </h2>
                <div className="space-y-8 text-deep-earth/80 leading-relaxed text-lg font-light">
                  <p className="text-xl">
                    Πτυχιούχος της{" "}
                    <strong>
                      Ιατρικής Σχολής του Αριστοτελείου Πανεπιστημίου
                      Θεσσαλονίκης (ΑΠΘ)
                    </strong>
                    , η ιατρός Μαριλένα Τοπαλίδου συνδυάζει την ακαδημαϊκή
                    αριστεία με μια βαθιά ενσυνείδητη, ολιστική προσέγγιση στη
                    σύγχρονη δερματολογία.
                  </p>
                  <p>
                    Εξειδικεύτηκε στη Δερματολογία - Αφροδισιολογία στο
                    Νοσοκομείο Αφροδισίων και Δερματικών Νόσων Θεσσαλονίκης,
                    αποκτώντας πολυετή εμπειρία σε όλο το φάσμα της κλινικής,
                    επεμβατικής και αισθητικής δερματολογίας. Κατέχει
                    μεταπτυχιακό τίτλο <strong>(Master&apos;s Degree)</strong>{" "}
                    από το Δημοκρίτειο Πανεπιστήμιο Θράκης.
                  </p>
                  <p>
                    Στο ιατρείο της στην Κομοτηνή, εφαρμόζει εξατομικευμένα
                    πρωτόκολλα που σέβονται τη μοναδικότητα του κάθε ασθενούς,
                    χρησιμοποιώντας τεχνολογίες αιχμής που εγγυώνται ασφάλεια
                    και φυσικά αποτελέσματα.
                  </p>
                  <div className="pt-10 grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-muted-green/30">
                    <div className="flex items-center gap-4 text-sm font-semibold tracking-wide">
                      <span className="w-10 h-10 rounded-full bg-terracotta/10 flex items-center justify-center text-terracotta">
                        <span className="material-symbols-outlined text-lg">
                          school
                        </span>
                      </span>
                      Μέλος EADV (European Academy)
                    </div>
                    <div className="flex items-center gap-4 text-sm font-semibold tracking-wide">
                      <span className="w-10 h-10 rounded-full bg-terracotta/10 flex items-center justify-center text-terracotta">
                        <span className="material-symbols-outlined text-lg">
                          workspace_premium
                        </span>
                      </span>
                      Μέλος ΕΔΕΕ (Ελληνική Εταιρεία)
                    </div>
                    <div className="flex items-center gap-4 text-sm font-semibold tracking-wide">
                      <span className="w-10 h-10 rounded-full bg-terracotta/10 flex items-center justify-center text-terracotta">
                        <span className="material-symbols-outlined text-lg">
                          biotech
                        </span>
                      </span>
                      Μέλος IDS (International Dermoscopy)
                    </div>
                    <div className="flex items-center gap-4 text-sm font-semibold tracking-wide">
                      <span className="w-10 h-10 rounded-full bg-terracotta/10 flex items-center justify-center text-terracotta">
                        <span className="material-symbols-outlined text-lg">
                          verified_user
                        </span>
                      </span>
                      Ιατρικός Σύλλογος Ροδόπης
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Find Us Section */}
        <section className="relative overflow-hidden" id="connect">
          <div
            className="absolute top-1/3 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(174, 191, 177, 0.08) 0%, transparent 70%)",
              filter: "blur(80px)",
            }}
          ></div>
          <div
            className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(125, 139, 122, 0.1) 0%, transparent 70%)",
              filter: "blur(60px)",
            }}
          ></div>

          <div className="max-w-7xl mx-auto px-6 relative z-10 py-32">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
              <div>
                <span className="inline-block px-4 py-1 border border-terracotta/40 rounded-full text-terracotta text-[10px] uppercase tracking-[0.3em] mb-6 font-bold">
                  Find Us
                </span>
                <h2 className="text-5xl md:text-7xl font-serif text-deep-earth leading-[1.05]">
                  Επισκεφθείτε
                  <br />
                  <span className="italic text-terracotta">το Ιατρείο</span>
                </h2>
              </div>
              <p className="text-deep-earth/50 max-w-sm leading-relaxed lg:text-right text-sm">
                Βρείτε μας στο κέντρο της Κομοτηνής και ξεκινήστε το ταξίδι σας
                προς μια πιο υγιή και ακτινοβόλα ζωή.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch mb-8">
              <div className="relative rounded-[32px] overflow-hidden shadow-xl h-[420px] md:h-[500px] lg:h-[560px] bg-warm-grey/60 border border-terracotta/40 lg:col-span-3">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3032.8!2d25.4036!3d41.1222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14a8436c8af5e5e7%3A0x685f92b7453be0a5!2zzqTOuc68LiDOnM-Az67Orc-Dz4POsSA1LCDOms6_zrzOv8-EzrfOvc6uIDY5MSAwMA!5e0!3m2!1sel!2sgr!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full map-frame"
                  title="Χάρτης ιατρείου Μαριλένα Τοπαλίδου"
                ></iframe>
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-6">
                  <div className="flex">
                    <div className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 text-deep-earth shadow-md border border-terracotta/35">
                      <span className="material-symbols-outlined text-base text-terracotta">
                        location_on
                      </span>
                      <div className="leading-tight">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-deep-earth/50">
                          Ιατρείο
                        </p>
                        <p className="text-xs font-serif">
                          Δ. Δ. Μπλέτσα 5, Κομοτηνή
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <a
                      href="https://maps.google.com/?q=Dim.+Mpletsa+5,+Komotini+691+00"
                      target="_blank"
                      className="pointer-events-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-terracotta text-white text-[11px] font-semibold tracking-[0.18em] uppercase shadow-lg hover:bg-sage transition-colors"
                    >
                      Άνοιγμα στο Maps
                      <span className="material-symbols-outlined text-sm">
                        open_in_new
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-5 lg:col-span-2">
                <div className="group relative rounded-[24px] overflow-hidden p-6 border border-sage/20 shadow-sm bg-white">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-muted-green/10 border border-muted-green/20 flex-shrink-0">
                      <span className="material-symbols-outlined text-xl text-muted-green">
                        location_on
                      </span>
                    </div>
                    <div>
                      <p className="text-deep-earth font-serif text-lg leading-snug">
                        Δ. Δ. Μπλέτσα 5
                      </p>
                      <p className="text-sm text-deep-earth/60">
                        3ος όροφος — Κέντρο Κομοτηνής, 69100
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Dim.+Mpletsa+5,+Komotini+691+00"
                    target="_blank"
                    className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.15em] text-sage hover:text-muted-green transition-colors group"
                  >
                    Οδηγίες
                    <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
                      east
                    </span>
                  </a>
                </div>

                <div className="group relative rounded-[24px] overflow-hidden p-6 flex items-center gap-5 hover-lift transition-all duration-500 border border-sage/20 shadow-sm bg-white">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-sage/5"></div>
                  <div className="relative z-10 w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 bg-sage/10 border border-sage/20">
                    <span className="material-symbols-outlined text-xl text-sage">
                      call
                    </span>
                  </div>
                  <div className="relative z-10">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1 text-deep-earth/40">
                      Τηλέφωνο
                    </p>
                    <a
                      href="tel:+302531033002"
                      className="text-deep-earth font-serif text-lg hover:text-sage transition-colors"
                    >
                      25310 33002
                    </a>
                  </div>
                </div>

                <div className="group relative rounded-[24px] overflow-hidden p-6 hover-lift transition-all duration-500 border border-muted-green/20 shadow-sm bg-white">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-muted-green/5"></div>
                  <div className="relative z-10 flex gap-4">
                    <div className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 bg-muted-green/10 border border-muted-green/20">
                      <span className="material-symbols-outlined text-xl text-sage">
                        schedule
                      </span>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-2 text-deep-earth/40">
                        Ωράριο Λειτουργίας
                      </p>
                      <div className="space-y-1 text-sm text-deep-earth/70">
                        <p>
                          <span className="font-semibold">Δευτέρα – Παρασκευή</span>
                          <span className="ml-1">09:00–21:00</span>
                        </p>
                        <p>
                          <span className="font-semibold">Σάββατο</span>
                          <span className="ml-1">09:00–15:30</span>
                        </p>
                        <p>
                          <span className="font-semibold">Κυριακή</span>
                          <span className="ml-1">Κλειστά</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-2">
                  <a
                    href="tel:+302531033002"
                    className="group relative rounded-[24px] overflow-hidden px-6 py-5 flex items-center gap-4 hover-lift transition-all duration-500 shadow-sm border border-terracotta/40 flex-1 bg-white text-deep-earth"
                  >
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-terracotta/5"></div>
                    <div className="relative z-10 w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 bg-terracotta/10 border border-terracotta/30">
                      <span className="material-symbols-outlined text-xl text-terracotta group-hover:rotate-12 transition-transform duration-300">
                        call
                      </span>
                    </div>
                    <div className="relative z-10">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1 text-deep-earth/50">
                        Κλείστε
                      </p>
                      <p className="font-serif text-lg leading-snug">Ραντεβού</p>
                    </div>
                    <span className="material-symbols-outlined text-2xl ml-auto relative z-10 group-hover:translate-x-1 transition-transform">
                      east
                    </span>
                  </a>
                  <a
                    href="https://maps.google.com/?q=Dim.+Mpletsa+5,+Komotini+691+00"
                    target="_blank"
                    className="group relative rounded-[24px] overflow-hidden px-6 py-5 flex items-center gap-4 hover-lift transition-all duration-500 shadow-sm border border-transparent flex-1 bg-terracotta text-white"
                  >
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/5"></div>
                    <div className="relative z-10 w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 bg-white/15 border border-white/20">
                      <span className="material-symbols-outlined text-xl text-white group-hover:rotate-12 transition-transform duration-300">
                        route
                      </span>
                    </div>
                    <div className="relative z-10">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1 text-white/60">
                        Οδηγίες
                      </p>
                      <p className="font-serif text-lg leading-snug">Πώς θα έρθετε</p>
                    </div>
                    <span className="material-symbols-outlined text-2xl ml-auto relative z-10 group-hover:translate-x-1 transition-transform text-white">
                      east
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="relative py-32 bg-white" id="gallery">
          <WaveDivider fillColor="var(--soft-white)" />
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
              <span className="text-terracotta font-bold tracking-[0.4em] uppercase text-xs mb-4 block">
                Atmosphere
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-deep-earth">
                Φωτογραφίες <span className="italic text-sage">Ιατρείου</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[300px]">
              <div className="md:col-span-2 md:row-span-2 rounded-[40px] overflow-hidden">
                <img
                  alt="Clinic Interior"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src="https://media.vrisko.gr/logos/1228632.webp"
                />
              </div>
              <div className="rounded-[40px] overflow-hidden">
                <img
                  alt="Gallery 2"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src="https://media.vrisko.gr/logos/437254.webp"
                />
              </div>
              <div className="rounded-[40px] overflow-hidden">
                <img
                  alt="Gallery 3"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src="https://media.vrisko.gr/logos/437255.webp"
                />
              </div>
              <div className="md:col-span-2 rounded-[40px] overflow-hidden">
                <img
                  alt="Gallery 4"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src="https://media.vrisko.gr/logos/437256.webp"
                />
              </div>
              <div className="rounded-[40px] overflow-hidden">
                <img
                  alt="Gallery 5"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src="https://media.vrisko.gr/logos/437257.webp"
                />
              </div>
              <div className="rounded-[40px] overflow-hidden">
                <img
                  alt="Gallery 6"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src="https://media.vrisko.gr/logos/437258.webp"
                />
              </div>
              <div className="rounded-[40px] overflow-hidden">
                <img
                  alt="Gallery 7"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src="https://media.vrisko.gr/logos/437259.webp"
                />
              </div>
              <div className="rounded-[40px] overflow-hidden">
                <img
                  alt="Gallery 8"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src="https://media.vrisko.gr/logos/437260.webp"
                />
              </div>
              <div className="rounded-[40px] overflow-hidden">
                <img
                  alt="Gallery 9"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src="https://media.vrisko.gr/logos/437261.webp"
                />
              </div>
              <div className="rounded-[40px] overflow-hidden">
                <img
                  alt="Gallery 10"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src="https://media.vrisko.gr/logos/437262.webp"
                />
              </div>
              <div className="md:col-span-2 rounded-[40px] overflow-hidden">
                <img
                  alt="Gallery 11"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src="https://media.vrisko.gr/logos/437263.webp"
                />
              </div>
              <div className="rounded-[40px] overflow-hidden">
                <img
                  alt="Gallery 12"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src="https://media.vrisko.gr/logos/437264.webp"
                />
              </div>
              <div className="rounded-[40px] overflow-hidden">
                <img
                  alt="Gallery 13"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src="https://media.vrisko.gr/logos/577851.webp"
                />
              </div>
              <div className="rounded-[40px] overflow-hidden">
                <img
                  alt="Gallery 14"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src="https://media.vrisko.gr/logos/577852.webp"
                />
              </div>
              <div className="rounded-[40px] overflow-hidden">
                <img
                  alt="Gallery 15"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src="https://media.vrisko.gr/logos/1228631.webp"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
