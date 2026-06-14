/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Menu, 
  X,
  CheckCircle2, 
  Sparkles, 
  MapPin, 
  BarChart3, 
  MessageSquare, 
  ArrowRight,
  ChevronRight
} from "lucide-react";

const sekolahAiImg = new URL("./assets/images/sekolah_ai_screenshot_1779852735790.png", import.meta.url).href;
const baksoBakarImg = new URL("./assets/images/bakso_bakar_screenshot_1779852754852.png", import.meta.url).href;
const slicedPromptImg = new URL("./assets/images/sliced_prompt_screenshot_1779852772074.png", import.meta.url).href;
const baliaKopiImg = new URL("./assets/images/balia_kopi_mockup_1779853917722.png", import.meta.url).href;
const madanPortfolioImg = new URL("./assets/images/madan_portfolio_mockup_1779853941638.png", import.meta.url).href;

const LOGO_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuBiS--00DJJttY2MUWFJbuJbeEr0ByWuUkB61ce566aeE74UJXx_8l_cft6Oa90lj7GMOZ4fy1obZbJdeD6wZBM-UXmFIlP1i7sUmsNSo617O72AfDvRirDv_DPfJ421-E46uHyE7vu5_Bqf7eL1CHcaeYX_vf6SYzJ9d3Gay5Fb4PPVrpvTOKlgw3C0LC2KNfr41tl9VkGmelX2n_Q9gJslNGg_7pnej39eoI2uQ28z2SrUPg8nEcmlzyHizTPHPXFYwnkwpddf_FB";

const WHATSAPP_NUMBER = "6281294779925";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Sliced Media, I would like to get a consultation about your digital marketing services.")}`; 
const INSTAGRAM_LINK = "https://instagram.com/slicedmedia.id";
const TIKTOK_LINK = "https://tiktok.com/@slicedmedia.id";

function getWhatsAppPackageLink(packageName: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello Sliced Media, I would like to choose the ${packageName} package`)}`;
}

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { staggerChildren: 0.1 }
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const navItems = ["Services", "Pricing", "Portfolio", "Process"];

  return (
    <div className="min-h-screen bg-surface-obsidian selection:bg-primary-gold selection:text-surface-obsidian">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-surface-obsidian/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <img src={LOGO_URL} alt="Sliced Media" className="h-8 w-auto brightness-200" />
              <span className="font-headline text-xl font-bold tracking-tighter text-primary-gold">SLICED MEDIA</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-sm font-medium text-on-surface-variant hover:text-primary-gold transition-colors"
                >
                  {item}
                </a>
              ))}
              <button 
                onClick={scrollToContact}
                className="bg-primary-gold text-surface-obsidian px-6 py-2 rounded-full text-sm font-bold hover:scale-105 active:scale-95 transition-all"
              >
                Contact Us
              </button>
            </div>

            {/* Mobile Toggle */}
            <button 
              className="md:hidden text-primary-gold"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-surface-obsidian border-b border-white/5 overflow-hidden"
            >
              <div className="px-4 py-8 space-y-6 flex flex-col items-center">
                {navItems.map((item) => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase()}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setIsMobileMenuOpen(false);
                      document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-2xl font-headline font-bold text-on-surface-variant hover:text-primary-gold transition-colors"
                  >
                    {item}
                  </a>
                ))}
                <button 
                  onClick={scrollToContact}
                  className="w-full max-w-xs bg-primary-gold text-surface-obsidian py-4 rounded-2xl text-lg font-bold shadow-xl shadow-primary-gold/10"
                >
                  Contact Us
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden px-4">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-gold/5 blur-[120px] rounded-full -mr-64 -mt-64" />
          <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary-gold/20 bg-primary-gold/5 text-primary-gold text-[10px] font-bold uppercase tracking-[0.2em] mb-8"
            >
              <Sparkles size={12} />
              AI-Powered Creative Agency
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[1.1] max-w-5xl"
            >
              Bangun Brand. <br />
              <span className="text-primary-gold">Dapatkan Lebih Banyak Pelanggan.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-lg md:text-xl text-on-surface-variant max-w-2xl mb-12"
            >
              Social media agency untuk UMKM & F&B. Kami handle branding & content — kamu fokus jalanin bisnis.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="bg-primary-gold text-surface-obsidian px-10 py-5 rounded-2xl text-lg font-bold flex items-center gap-2 shadow-2xl shadow-primary-gold/20 cursor-pointer"
              >
                Mulai Konsultasi Gratis
                <ArrowRight size={20} />
              </motion.a>
              <motion.a 
                href="#portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
                }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="border border-white/10 hover:border-white/20 px-10 py-5 rounded-2xl text-lg font-medium transition-all flex items-center justify-center cursor-pointer"
              >
                Lihat Portfolio
              </motion.a>
            </motion.div>
          </div>
        </section>

        {/* Marquee Section */}
        <div className="py-12 border-y border-white/5 bg-white/[0.02] overflow-hidden whitespace-nowrap">
          <div className="animate-marquee flex items-center gap-12 font-headline text-3xl md:text-5xl uppercase font-black opacity-20 text-white select-none">
            {Array(10).fill(0).map((_, i) => (
              <div key={i} className="flex items-center gap-12">
                <span>Building Modern Brands</span>
                <span className="text-primary-gold">★</span>
                <span>AI-Driven Strategy</span>
                <span className="text-primary-gold">★</span>
                <span>F&B Specialists</span>
                <span className="text-primary-gold">★</span>
              </div>
            ))}
          </div>
        </div>

        {/* Services / Pricing */}
        <section id="services" className="py-24 px-4 bg-surface-dim">
          <div className="max-w-7xl mx-auto">
            <motion.div {...fadeInUp} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Apa yang Kami Kerjakan</h2>
              <p className="text-on-surface-variant">Pilih paket yang sesuai dengan kebutuhan pertumbuhan brand kamu.</p>
            </motion.div>

            <div id="pricing" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  name: "PAKET STARTER",
                  packageName: "Starter",
                  price: "5JT",
                  period: "/bulan",
                  features: ["Logo 3 variasi", "Bio IG", "6 template konten", "Highlight cover", "Setup 1 food delivery"]
                },
                {
                  name: "PAKET LANDING PAGE",
                  packageName: "Landing Page",
                  price: "3JT",
                  period: "/project",
                  features: ["1 Page Premium design", "Responsive mobile-first", "WA & Social integration", "SEO & Speed optimization", "Hosting setup", "3x Revisions & Support"]
                },
                {
                  name: "PAKET GROWTH",
                  packageName: "Growth",
                  price: "7.5JT",
                  period: "/bulan",
                  popular: true,
                  features: ["Semua fitur Starter", "Brand identity kit", "12 template & 30-day calendar", "Caption ideas", "Setup 3 food delivery", "Monthly consultation"]
                },
                {
                  name: "PAKET PREMIUM",
                  packageName: "Premium",
                  price: "12.5JT",
                  period: "/bulan",
                  features: ["Semua fitur Growth", "20 konten & Scheduling", "Ads mgmt & Analytics report", "24h WA support", "2x Zoom consultation"]
                }
              ].map((plan, i) => (
                <motion.div 
                  key={plan.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative p-8 rounded-3xl border ${plan.popular ? 'border-primary-gold bg-primary-gold/5' : 'border-white/10 bg-white/[0.02]'} transition-all hover:scale-[1.02] overflow-hidden group flex flex-col justify-between`}
                >
                  <div>
                    {plan.popular && (
                      <div className="absolute top-4 right-4 bg-primary-gold text-surface-obsidian text-[10px] px-3 py-1 rounded-full font-black tracking-widest uppercase">
                        Paling Laris
                      </div>
                    )}
                    <h3 className="text-primary-gold font-bold text-sm mb-4 tracking-widest uppercase">{plan.name}</h3>
                    <div className="flex items-baseline gap-1 mb-8">
                      <span className="text-4xl font-bold">Rp{plan.price}</span>
                      <span className="text-on-surface-variant text-sm">{plan.period}</span>
                    </div>
                    <ul className="space-y-4 mb-12">
                      {plan.features.map(f => (
                        <li key={f} className="flex items-center gap-3 text-on-surface-variant text-sm">
                          <CheckCircle2 size={16} className="text-primary-gold shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <motion.a 
                      href={getWhatsAppPackageLink(plan.packageName)}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                      className={`block text-center w-full py-4 rounded-xl font-bold transition-all cursor-pointer ${plan.popular ? 'bg-primary-gold text-surface-obsidian' : 'bg-white/10 hover:bg-white/20 hover:text-primary-gold'}`}
                    >
                      Pilih Paket
                    </motion.a>
                  </div>
                  <div className="ai-glow absolute inset-0 pointer-events-none group-hover:opacity-10 transition-opacity" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Us */}
        <section className="py-24 px-4 bg-surface-obsidian relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <motion.div {...fadeInUp} className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Kenapa Sliced Media Berbeda</h2>
            </motion.div>

            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              className="grid grid-cols-1 md:grid-cols-3 gap-12"
            >
              {[
                {
                  icon: <Sparkles className="text-primary-gold" size={32} />,
                  title: "AI-Powered",
                  desc: "Proses desain dan riset audiens lebih cepat dan akurat menggunakan teknologi AI terbaru."
                },
                {
                  icon: <MapPin className="text-primary-gold" size={32} />,
                  title: "Fokus Lokal",
                  desc: "Paham karakteristik UMKM & F&B di Malang. Strategi kami grounded dan realistis."
                },
                {
                  icon: <BarChart3 className="text-primary-gold" size={32} />,
                  title: "Hasil Terukur",
                  desc: "Tidak hanya \"posting\", kami berikan laporan performa yang jelas dan mudah dipahami."
                }
              ].map((item, i) => (
                <motion.div key={i} variants={fadeInUp} className="flex flex-col items-center text-center group">
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-primary-gold/10 group-hover:border-primary-gold/20 transition-all duration-500">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4 whitespace-nowrap">{item.title}</h3>
                  <p className="text-on-surface-variant">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Portfolio */}
        <section id="portfolio" className="py-24 px-4 bg-surface-dim">
          <div className="max-w-7xl mx-auto">
            <motion.div {...fadeInUp} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Hasil Kerja Kami</h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
              <motion.a 
                href="https://sekolah-ai-732410705195.asia-southeast1.run.app/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQPOTM2NjE5NzQzMzkyNDU5AAGnZEftdF459rAlgqRhSfiLtvKmDewtCU5iCjXOuJ2C5pcfnNJ2zqwfefi0diM_aem_d-sAPy-vIFkuNKL7YRb1tQ"
                target="_blank"
                rel="noopener noreferrer"
                {...fadeInUp}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden group border border-white/5 block cursor-pointer"
              >
                <img 
                  src={sekolahAiImg} 
                  alt="Sekolah AI" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-8">
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.2em] text-primary-gold uppercase mb-2 block">AI Education Platform</span>
                    <h3 className="text-2xl font-bold group-hover:text-primary-gold transition-colors">Sekolah AI Academy</h3>
                  </div>
                </div>
              </motion.a>
              
              <motion.a 
                href="https://balia-kopi-583200285500.asia-southeast1.run.app"
                target="_blank"
                rel="noopener noreferrer"
                {...fadeInUp}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-3xl overflow-hidden group border border-white/5 block cursor-pointer"
              >
                <img 
                  src={baliaKopiImg} 
                  alt="Balia Kopi" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.2em] text-primary-gold uppercase mb-1 block">Cafe & Roastery Website</span>
                    <h3 className="font-bold group-hover:text-primary-gold transition-colors">Balia Kopi Specialty</h3>
                  </div>
                </div>
              </motion.a>
              
              <motion.a 
                href="https://tinyurl.com/baksobakartrowulan65"
                target="_blank"
                rel="noopener noreferrer"
                {...fadeInUp}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-3xl overflow-hidden group border border-white/5 block cursor-pointer"
              >
                <img 
                  src={baksoBakarImg} 
                  alt="Bakso Bakar Trowulan 65" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.2em] text-primary-gold uppercase mb-1 block">F&B Branding & Content</span>
                    <h3 className="font-bold group-hover:text-primary-gold transition-colors">Bakso Bakar Trowulan 65</h3>
                  </div>
                </div>
              </motion.a>

              <motion.a 
                href="https://portofolio-madan-54p8.vercel.app/#portfolio"
                target="_blank"
                rel="noopener noreferrer"
                {...fadeInUp}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-3xl overflow-hidden group border border-white/5 block cursor-pointer"
              >
                <img 
                  src={madanPortfolioImg} 
                  alt="Madan Portfolio" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.2em] text-primary-gold uppercase mb-1 block">Studio Portfolio Showcase</span>
                    <h3 className="font-bold group-hover:text-primary-gold transition-colors">Portofolio Madan</h3>
                  </div>
                </div>
              </motion.a>
              
              <motion.a 
                href="https://tinyurl.com/slicedprompt"
                target="_blank"
                rel="noopener noreferrer"
                {...fadeInUp}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-3xl overflow-hidden group border border-white/5 block cursor-pointer"
              >
                <img 
                  src={slicedPromptImg} 
                  alt="Sliced Prompt" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.2em] text-primary-gold uppercase mb-1 block">AI Prompt Hub</span>
                    <h3 className="font-bold group-hover:text-primary-gold transition-colors">Sliced Prompt Curation</h3>
                  </div>
                </div>
              </motion.a>

              <motion.a 
                href="https://instagram.com/slicedmedia.id"
                target="_blank"
                rel="noopener noreferrer"
                {...fadeInUp}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-3xl bg-white/[0.03] border border-white/5 flex items-center justify-center group cursor-pointer"
              >
                <div className="text-center">
                  <p className="text-on-surface-variant font-bold mb-2 group-hover:text-primary-gold transition-colors">Lihat Lainnya</p>
                  <ChevronRight size={24} className="mx-auto text-primary-gold group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.a>
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="py-24 px-4 bg-surface-obsidian">
          <div className="max-w-4xl mx-auto">
            <motion.div {...fadeInUp} className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Cara Kerja Kami</h2>
            </motion.div>

            <div className="space-y-20 relative">
              <div className="absolute left-8 top-0 bottom-0 w-px bg-white/10 hidden md:block" />
              {[
                {
                  step: "01",
                  title: "Konsultasi Gratis",
                  desc: "Diskusi santai tentang brand kamu, tantangan yang dihadapi, dan goal yang ingin dicapai."
                },
                {
                  step: "02",
                  title: "Proposal & Deal",
                  desc: "Kami siapkan strategi kustom dan penawaran transparan sesuai budget UMKM kamu."
                },
                {
                  step: "03",
                  title: "Eksekusi",
                  desc: "Tim kami mulai bekerja mengurus visual, konten, dan setup operasional digital brand kamu."
                },
                {
                  step: "04",
                  title: "Deliver & Support",
                  desc: "Hasil final dikirimkan, performa dipantau, dan konsultasi rutin terus berjalan."
                }
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col md:flex-row gap-8 items-start relative z-10"
                >
                  <div className="w-16 h-16 rounded-2xl bg-primary-gold text-surface-obsidian flex items-center justify-center font-bold text-xl shrink-0 shadow-lg shadow-primary-gold/10">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-4 leading-tight">{item.title}</h3>
                    <p className="text-on-surface-variant text-lg leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section id="contact" className="py-24 px-4">
          <div className="max-w-5xl mx-auto rounded-[3rem] bg-primary-gold p-12 md:p-24 text-center text-surface-obsidian relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,_rgba(255,255,255,0.3),transparent_70%)] pointer-events-none" />
            <motion.div {...fadeInUp}>
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Sudah Waktunya Brand Kamu Naik Level</h2>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="bg-surface-obsidian text-primary-gold px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-2xl cursor-pointer"
                >
                  <MessageSquare size={20} />
                  Hubungi di WhatsApp
                </motion.a>
                <motion.a 
                  href={INSTAGRAM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="border-2 border-surface-obsidian/20 hover:border-surface-obsidian px-10 py-5 rounded-2xl font-bold transition-all flex items-center justify-center cursor-pointer"
                >
                  DM di Instagram
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="pt-24 pb-12 px-4 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img src={LOGO_URL} alt="Sliced Media" className="h-8 w-auto brightness-200" />
              <span className="font-headline text-xl font-bold text-primary-gold tracking-tighter">SLICED MEDIA</span>
            </div>
            <p className="text-on-surface-variant max-w-sm text-sm uppercase tracking-[0.2em] font-medium leading-relaxed opacity-60">
              Building modern brands for modern business. Architecting digital mastery.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-on-surface-variant font-bold tracking-widest uppercase text-[10px]">
              <li><a href="#" className="hover:text-primary-gold transition-colors">About Us</a></li>
              <li>
                <a 
                  href="#services" 
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-primary-gold transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a 
                  href="#pricing" 
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-primary-gold transition-colors"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a 
                  href="#portfolio" 
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-primary-gold transition-colors"
                >
                  Portfolio
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Social</h4>
            <ul className="space-y-4 text-sm text-on-surface-variant font-bold tracking-widest uppercase text-[10px]">
              <li><a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-primary-gold transition-colors">Instagram</a></li>
              <li><a href={TIKTOK_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-primary-gold transition-colors">TikTok</a></li>
              <li><a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-primary-gold transition-colors">WhatsApp</a></li>
              <li><span className="opacity-40">Malang, Indonesia</span></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:row gap-4 justify-between items-center text-xs text-on-surface-variant/40 font-bold tracking-widest uppercase">
          <p>© 2026 SLICED MEDIA. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <button className="hover:text-primary-gold">Privacy Policy</button>
            <button className="hover:text-primary-gold">Terms of Service</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
