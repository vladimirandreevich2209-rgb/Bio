/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Shield, Sparkles, Menu, X, ArrowUp, Activity, Bell } from 'lucide-react';
import { useLanguage } from './context/LanguageContext';

// Import our modular custom components
import HeroSection from './components/HeroSection';
import PainPoints from './components/PainPoints';
import TechSimulator from './components/TechSimulator';
import AudienceTabs from './components/AudienceTabs';
import PreOrderWidget from './components/PreOrderWidget';
import FAQSection from './components/FAQSection';
import VenturePortal from './components/VenturePortal';
import Footer from './components/Footer';

const dict = {
  ru: {
    problems: 'Проблемы',
    howItWorks: 'Как это работает',
    applications: 'Применение',
    faq: 'FAQ',
    investors: 'Инвесторам',
    preorder: 'Предзаказ',
    mobileProblems: 'Проблемы рынка',
    mobileTech: 'Технологии щита',
    mobileApps: 'Сферы применения',
    mobileFaq: 'Вопросы и ответы',
    mobileVenture: 'Венчурный портал',
    mobilePreorder: 'Оформить предзаказ',
    companyContacts: 'Контакты компании:',
    backToTop: 'Вернуться наверх',
    monitoringTitle: 'Мониторинг Bio-Guard',
    initialNotif: '⚡ Первая партия Bio-Guard V4.0 зарезервирована на 90%!',
    notifs: [
      '⚡ Сформирована очередная бронь Bio-Guard из г. Сочи!',
      '🛡️ Режим Кемпинга: Достигнута 99.4% эффективность против клещей.',
      '📈 Аккредитован новый венчурный инвестор из Сингапура.',
      '🌱 Эко-френдли сертификация ISO 14001 получена!',
      '🔥 Осталось менее 150 ловушек со скидкой 40%!'
    ]
  },
  en: {
    problems: 'Problems',
    howItWorks: 'How it works',
    applications: 'Applications',
    faq: 'FAQ',
    investors: 'Investors',
    preorder: 'Pre-order',
    mobileProblems: 'Market Problems',
    mobileTech: 'Shield Tech',
    mobileApps: 'Applications',
    mobileFaq: 'FAQ',
    mobileVenture: 'Venture Portal',
    mobilePreorder: 'Place Pre-order',
    companyContacts: 'Company Contacts:',
    backToTop: 'Back to Top',
    monitoringTitle: 'Bio-Guard Monitoring',
    initialNotif: '⚡ First batch of Bio-Guard V4.0 is 90% reserved!',
    notifs: [
      '⚡ Another Bio-Guard pre-order received from Aspen!',
      '🛡️ Camping Mode: 99.4% efficacy against ticks achieved.',
      '📈 New venture investor accredited from Singapore.',
      '🌱 Eco-friendly ISO 14001 certification received!',
      '🔥 Less than 150 devices left at 40% discount!'
    ]
  }
};

export default function App() {
  const { language, setLanguage } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [customCursorPos, setCustomCursorPos] = useState({ x: -100, y: -100 });
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [notifText, setNotifText] = useState<string>('');
  const [showNotif, setShowNotif] = useState<boolean>(false);

  const t = dict[language];

  // Monitor Scroll Progress for the Top Loading Indicator Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Handle cursor movement
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCustomCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Monitor scrolling to show "Back to Top" button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Trigger brief floating notifications for high engagement
  useEffect(() => {
    const interval = setInterval(() => {
      const activeNotifs = dict[language].notifs;
      const idx = Math.floor(Math.random() * activeNotifs.length);
      setNotifText(activeNotifs[idx]);
      setShowNotif(true);

      const timeout = setTimeout(() => {
        setShowNotif(false);
      }, 5000);

      return () => clearTimeout(timeout);
    }, 18000); // Every 18 seconds

    // Initial delay notification
    const initialTimeout = setTimeout(() => {
      setNotifText(dict[language].initialNotif);
      setShowNotif(true);
      setTimeout(() => setShowNotif(false), 5000);
    }, 4000);

    return () => {
      clearInterval(interval);
      clearTimeout(initialTimeout);
    };
  }, [language]);

  // Smooth Scroll handler
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="bg-brand-dark text-white font-sans overflow-x-hidden min-h-screen relative selection:bg-brand-neon selection:text-brand-dark">
      
      {/* 1. Cinematic Custom Cursor (Desktop only, subtle trailing glow) */}
      <div 
        className="hidden md:block fixed w-8 h-8 rounded-full border border-brand-neon/20 pointer-events-none z-50 mix-blend-screen transition-transform duration-75 -translate-x-1/2 -translate-y-1/2"
        style={{ left: `${customCursorPos.x}px`, top: `${customCursorPos.y}px` }}
      >
        <div className="w-2 h-2 rounded-full bg-brand-neon/60 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 glow-neon" />
      </div>

      {/* 2. Top Scroll Indicator Line */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-brand-neon z-50 origin-left shadow-[0_0_10px_#deff9a]"
        style={{ scaleX }}
      />

      {/* 3. Frosted Glass Premium Header/Navbar */}
      <header className="fixed top-0 inset-x-0 h-20 bg-brand-dark/70 backdrop-blur-md border-b border-white/5 z-40 flex items-center" id="navbar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between">
          
          {/* Logo with Bio-Guard typography */}
          <div 
            onClick={() => scrollToSection('hero')} 
            className="flex items-center space-x-3 cursor-pointer group"
            id="nav-logo"
          >
            <div className="w-8 h-8 rounded-full neon-border-glow flex items-center justify-center transition-all group-hover:scale-105 duration-300">
              <div className="w-2.5 h-2.5 bg-[#deff9a] rounded-full animate-pulse" />
            </div>
            <div>
              <span className="font-display font-bold text-white tracking-wider text-base uppercase">Bio-Guard</span>
              <span className="text-[8px] font-mono text-brand-neon block tracking-widest uppercase">SLEEPER AGENT 4.0</span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 text-sm" id="nav-desktop-items">
            <button onClick={() => scrollToSection('pain-points')} className="text-gray-400 hover:text-white transition-colors cursor-pointer">{t.problems}</button>
            <button onClick={() => scrollToSection('simulator')} className="text-gray-400 hover:text-[#deff9a] transition-colors cursor-pointer">{t.howItWorks}</button>
            <button onClick={() => scrollToSection('audiences')} className="text-gray-400 hover:text-[#deff9a] transition-colors cursor-pointer">{t.applications}</button>
            <button onClick={() => scrollToSection('faq')} className="text-gray-400 hover:text-[#deff9a] transition-colors cursor-pointer">{t.faq}</button>
            <button onClick={() => scrollToSection('venture')} className="text-gray-400 hover:text-[#deff9a] transition-colors cursor-pointer">{t.investors}</button>
          </nav>

          {/* Right Header Action Button */}
          <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
            {/* Subtle premium glassmorphic language switch toggle */}
            <div className="flex items-center bg-white/[0.03] border border-white/10 p-0.5 rounded-full" id="lang-switch-toggle">
              <button 
                onClick={() => setLanguage('ru')}
                className={`px-2.5 py-1 rounded-full text-[10px] font-mono transition-all cursor-pointer ${
                  language === 'ru' 
                    ? 'bg-[#deff9a] text-brand-dark font-extrabold shadow-[0_2px_4px_rgba(222,255,154,0.3)]' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                RU
              </button>
              <button 
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1 rounded-full text-[10px] font-mono transition-all cursor-pointer ${
                  language === 'en' 
                    ? 'bg-[#deff9a] text-brand-dark font-extrabold shadow-[0_2px_4px_rgba(222,255,154,0.3)]' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <a 
              href="mailto:CEO@BioGuard.ai" 
              className="text-xs font-mono text-brand-text-muted hover:text-brand-neon transition-colors"
            >
              CEO@BioGuard.ai
            </a>
            
            <button
              onClick={() => scrollToSection('preorder')}
              className="px-6 py-2.5 neon-btn text-brand-dark font-sans font-bold text-xs rounded-full uppercase tracking-wider cursor-pointer"
              id="nav-btn-preorder"
            >
              {t.preorder}
            </button>
          </div>

          {/* Mobile menu and Language container */}
          <div className="flex md:hidden items-center space-x-3">
            {/* Simple Mobile language selector */}
            <div className="flex items-center bg-white/[0.03] border border-white/10 p-0.5 rounded-full" id="lang-switch-toggle-mobile">
              <button 
                onClick={() => setLanguage(language === 'ru' ? 'en' : 'ru')}
                className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-white/[0.05] text-brand-neon uppercase cursor-pointer"
              >
                {language === 'ru' ? 'RU' : 'EN'}
              </button>
            </div>

            {/* Mobile menu toggle button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-brand-gray/80 border border-white/5 text-gray-400 hover:text-white cursor-pointer"
              id="nav-mobile-toggle"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* 4. Mobile Menu Overlay */}
      <motion.div 
        className={`fixed inset-0 bg-brand-dark/95 backdrop-blur-lg z-30 md:hidden pt-24 px-6 flex flex-col justify-between pb-8 ${mobileMenuOpen ? 'block' : 'hidden'}`}
        initial={{ opacity: 0, y: -20 }}
        animate={mobileMenuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        transition={{ duration: 0.2 }}
        id="nav-mobile-overlay"
      >
        <div className="space-y-5 flex flex-col items-start">
          <button onClick={() => scrollToSection('pain-points')} className="text-xl font-display font-medium text-gray-300 hover:text-white py-2 text-left w-full">{t.mobileProblems}</button>
          <button onClick={() => scrollToSection('simulator')} className="text-xl font-display font-medium text-gray-300 hover:text-white py-2 text-left w-full">{t.mobileTech}</button>
          <button onClick={() => scrollToSection('audiences')} className="text-xl font-display font-medium text-gray-300 hover:text-white py-2 text-left w-full">{t.mobileApps}</button>
          <button onClick={() => scrollToSection('faq')} className="text-xl font-display font-medium text-gray-300 hover:text-white py-2 text-left w-full">{t.mobileFaq}</button>
          <button onClick={() => scrollToSection('venture')} className="text-xl font-display font-medium text-gray-300 hover:text-white py-2 text-left w-full">{t.mobileVenture}</button>
          <button 
            onClick={() => scrollToSection('preorder')}
            className="w-full py-3.5 bg-brand-neon text-brand-dark font-sans font-bold text-center rounded uppercase tracking-wider"
          >
            {t.mobilePreorder}
          </button>
        </div>
        
        <div className="border-t border-white/5 pt-6 space-y-2">
          <span className="text-3xs font-mono text-brand-text-muted uppercase">{t.companyContacts}</span>
          <p className="text-sm font-mono text-white">CEO@BioGuard.ai</p>
        </div>
      </motion.div>


      {/* 5. Live Interactive Blocks */}
      <main className="relative">
        {/* Block 1: Hero */}
        <HeroSection onPreOrderClick={() => scrollToSection('preorder')} />

        {/* Block 2: Pain Points */}
        <PainPoints />

        {/* Block 3: Tech Simulator */}
        <TechSimulator />

        {/* Block 4: Target Audiences */}
        <AudienceTabs />

        {/* Block 5: Preorder Widget */}
        <PreOrderWidget />

        {/* Block 5.5: Frequently Asked Questions */}
        <FAQSection />

        {/* Block 6: Venture Capital Portal */}
        <VenturePortal />

        {/* Block 7: Footer */}
        <Footer />
      </main>

      {/* 6. Live Interactive Notification Hub */}
      <AnimatePresence>
        {showNotif && (
          <motion.div
            initial={{ opacity: 0, x: 50, y: 0 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            className="fixed bottom-6 right-6 z-40 bg-brand-gray/95 border border-brand-neon/30 text-white p-4 rounded-xl shadow-2xl backdrop-blur-md max-w-sm flex items-start space-x-3 glow-neon"
            id="live-notif-hub"
          >
            <div className="p-1.5 rounded-lg bg-brand-neon/10 border border-brand-neon/20 mt-0.5">
              <Bell className="w-4 h-4 text-brand-neon animate-swing" />
            </div>
            <div className="space-y-0.5">
              <span className="text-[9px] font-mono text-brand-neon uppercase font-semibold">{t.monitoringTitle}</span>
              <p className="text-xs text-gray-200 leading-tight font-sans font-light">
                {notifText}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 7. Back To Top Floating Action Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => scrollToSection('hero')}
            className="fixed bottom-6 left-6 z-40 p-3 bg-brand-gray hover:bg-zinc-900 border border-white/10 hover:border-brand-neon/30 rounded-full text-brand-neon shadow-2xl transition-all cursor-pointer"
            title={t.backToTop}
            id="btn-back-to-top"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
