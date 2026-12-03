/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Calendar, Mail, FileText, Check, Shield, TrendingUp, Cpu, Globe, ArrowUpRight, X, AlertCircle } from 'lucide-react';
import { InvestorRequest } from '../types';

export default function VenturePortal() {
  // Counters states
  const [arr, setArr] = useState<number>(0);
  const [dataPoints, setDataPoints] = useState<number>(0);
  const [market, setMarket] = useState<number>(0);
  const [hasAnimated, setHasAnimated] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Download simulation
  const [downloading, setDownloading] = useState<boolean>(false);
  const [downloadProgress, setDownloadProgress] = useState<number>(0);
  const [downloadStepText, setDownloadStepText] = useState<string>('');
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);

  // Pitch Modal state
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [investorForm, setInvestorForm] = useState<InvestorRequest>({
    name: '',
    email: '',
    company: '',
    investmentTicket: '100k-500k',
    message: ''
  });
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof InvestorRequest, string>>>({});
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [formSubmitting, setFormSubmitting] = useState<boolean>(false);

  // Simple intersection observer to trigger counters
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, [hasAnimated]);

  // Run counting animation once triggered
  useEffect(() => {
    if (!hasAnimated) return;

    let startTimestamp: number | null = null;
    const duration = 2000; // 2 seconds

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);

      // Ease out quad
      const easedProgress = progress * (2 - progress);

      setArr(Math.floor(easedProgress * 100));
      setDataPoints(parseFloat((easedProgress * 12.4).toFixed(1)));
      setMarket(Math.floor(easedProgress * 166));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [hasAnimated]);

  // Download simulation sequence
  const startDownload = () => {
    if (downloading || downloadSuccess) return;
    setDownloading(true);
    setDownloadProgress(0);
    setDownloadStepText('Инициализация безопасного SSL-туннеля...');

    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        const next = prev + Math.floor(Math.random() * 15) + 5;
        
        // Update helper texts based on progress
        if (next < 25) {
          setDownloadStepText('Авторизация цифровой подписи Bio-Guard...');
        } else if (next < 50) {
          setDownloadStepText('Сборка финансового тизера (PDF)...');
        } else if (next < 75) {
          setDownloadStepText('Шифрование данных алгоритмом AES-256...');
        } else if (next < 95) {
          setDownloadStepText('Финальная сверка хэш-сумм SHA-256...');
        } else {
          setDownloadStepText('Передача файла завершена!');
        }

        if (next >= 100) {
          clearInterval(interval);
          setDownloading(false);
          setDownloadSuccess(true);
          
          // Trigger actual document mock download
          const link = document.createElement('a');
          link.href = '#';
          link.setAttribute('download', 'BioGuard_Venture_Teaser_2026.pdf');
          // In real life, downloads, here we just show visual success
          return 100;
        }
        return next;
      });
    }, 350);
  };

  const handleInvestorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Partial<Record<keyof InvestorRequest, string>> = {};
    if (!investorForm.name.trim()) errors.name = 'Введите ФИО представителя';
    if (!investorForm.email.trim()) {
      errors.email = 'Введите ваш email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(investorForm.email)) {
      errors.email = 'Некорректный email';
    }
    if (!investorForm.company.trim()) errors.company = 'Укажите название Фонда / Синдиката';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setFormSubmitting(true);

    setTimeout(() => {
      setFormSubmitting(false);
      setFormSubmitted(true);
    }, 1500);
  };

  return (
    <section className="py-24 bg-black relative border-t border-white/5 overflow-hidden" id="venture">
      {/* Visual background decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] rounded-full bg-brand-neon/3 blur-[140px] pointer-events-none" />
      <div className="absolute right-0 bottom-0 w-[300px] h-[300px] rounded-full bg-emerald-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={containerRef}>
        
        {/* Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-mono text-brand-neon uppercase tracking-widest block">Для инвесторов & фондов</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white uppercase leading-tight">
              Венчурный портал <br />
              <span className="text-brand-neon glow-neon-text">Bio-Guard Venture Capital</span>
            </h2>
            <p className="text-brand-text-muted font-sans font-light max-w-2xl text-sm sm:text-base">
              Уникальный Hardware-стартап с маржинальностью ПО. Мы создаем первый децентрализованный экологический щит Земли на основе ИИ и биомиметики. Ознакомьтесь с нашими финансовыми планами и станьте частью раунда серии А.
            </p>
          </div>
          
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="px-4 py-2 bg-brand-neon/10 border border-brand-neon/30 text-brand-neon font-mono text-2xs uppercase tracking-wider rounded-lg flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-neon animate-ping" />
              <span>Раунд Serie A: Открыт ($12M Hard Cap)</span>
            </div>
          </div>
        </div>

        {/* Financial Metrics Counter Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16" id="venture-counters-grid">
          
          {/* Metric 1: ARR */}
          <div className="glass-panel rounded-2xl border border-white/5 p-8 flex flex-col justify-between space-y-4 hover:border-brand-neon/20 transition-all duration-300">
            <div className="flex justify-between items-start">
              <div className="p-3 bg-brand-gray/80 border border-white/5 rounded-xl">
                <TrendingUp className="w-6 h-6 text-brand-neon" />
              </div>
              <span className="text-3xs font-mono text-brand-neon uppercase tracking-wider bg-brand-neon/10 border border-brand-neon/20 px-2 py-0.5 rounded">Target 2029</span>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-baseline space-x-1">
                <span className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
                  ${arr}M+
                </span>
              </div>
              <h4 className="text-xs font-mono text-brand-neon uppercase">ARR (Повторяющаяся выручка)</h4>
              <p className="text-xs text-brand-text-muted font-sans font-light leading-relaxed">
                Высокомаржинальная подписка на сменные кассеты-активаторы и картриджи обеспечивает стабильный денежный поток.
              </p>
            </div>
          </div>

          {/* Metric 2: Big Data */}
          <div className="glass-panel rounded-2xl border border-white/5 p-8 flex flex-col justify-between space-y-4 hover:border-brand-neon/20 transition-all duration-300">
            <div className="flex justify-between items-start">
              <div className="p-3 bg-brand-gray/80 border border-white/5 rounded-xl">
                <Cpu className="w-6 h-6 text-brand-neon" />
              </div>
              <span className="text-3xs font-mono text-brand-neon uppercase tracking-wider bg-brand-neon/10 border border-brand-neon/20 px-2 py-0.5 rounded">Realtime IoT</span>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-baseline space-x-1">
                <span className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
                  {dataPoints}B+
                </span>
              </div>
              <h4 className="text-xs font-mono text-brand-neon uppercase">Точек данных (Big Data)</h4>
              <p className="text-xs text-brand-text-muted font-sans font-light leading-relaxed">
                Умные датчики приборов собирают глобальную климатическую карту активности насекомых, ценную для ВОЗ и сельского хозяйства.
              </p>
            </div>
          </div>

          {/* Metric 3: Global Market */}
          <div className="glass-panel rounded-2xl border border-white/5 p-8 flex flex-col justify-between space-y-4 hover:border-brand-neon/20 transition-all duration-300">
            <div className="flex justify-between items-start">
              <div className="p-3 bg-brand-gray/80 border border-white/5 rounded-xl">
                <Globe className="w-6 h-6 text-brand-neon" />
              </div>
              <span className="text-3xs font-mono text-emerald-400 uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">8.2% CAGR</span>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-baseline space-x-1">
                <span className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
                  ${market}B+
                </span>
              </div>
              <h4 className="text-xs font-mono text-brand-neon uppercase">Объем мирового рынка</h4>
              <p className="text-xs text-brand-text-muted font-sans font-light leading-relaxed">
                Глобальный сегмент Pest Control & Mosquito Protection растет ускоренными темпами из-за глобального потепления.
              </p>
            </div>
          </div>

        </div>

        {/* Exclusive Investor Action Panel */}
        <div className="glass-panel-neon rounded-2xl border border-brand-neon/20 p-8 sm:p-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-8" id="venture-actions">
          
          {/* Left information description */}
          <div className="space-y-4 max-w-xl">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-brand-neon animate-pulse" />
              <span className="text-xs font-mono font-semibold text-brand-neon uppercase tracking-wider">Материалы конфиденциальности:</span>
            </div>
            <h3 className="text-xl font-display font-bold text-white uppercase">Финансовая документация и Инвестиционный меморандум</h3>
            <p className="text-xs sm:text-sm text-brand-text-muted font-sans font-light leading-relaxed">
              Вы можете скачать сокращенный Инвестиционный тизер (Onepager PDF) в реальном времени или оставить заявку на полноценный питч с СЕО стартапа для обсуждения условий распределения долей.
            </p>
          </div>

          {/* Right Action buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 flex-shrink-0" id="venture-btn-container">
            
            {/* Download teaser with animated simulator */}
            <div className="relative flex flex-col min-w-[200px]" id="teaser-downloader-box">
              <AnimatePresence mode="wait">
                {!downloadSuccess ? (
                  <button
                    onClick={startDownload}
                    disabled={downloading}
                    className="px-6 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-sans font-medium text-sm rounded-full transition-all flex items-center justify-center space-x-2.5 cursor-pointer backdrop-blur-md"
                    id="venture-btn-download"
                  >
                    <Download className={`w-4 h-4 ${downloading ? 'animate-bounce' : ''}`} />
                    <span>Скачать тизер (PDF)</span>
                  </button>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="px-6 py-4 bg-brand-neon/10 border border-brand-neon/30 text-brand-neon font-sans font-bold text-sm rounded-full flex items-center justify-center space-x-2.5"
                    id="teaser-download-completed"
                  >
                    <Check className="w-4 h-4 text-brand-neon" />
                    <span>Тизер успешно скачан!</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Progress bar overlay during downloading */}
              {downloading && (
                <div className="absolute inset-x-0 -bottom-8 space-y-1">
                  <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-[#deff9a]"
                      initial={{ width: '0%' }}
                      animate={{ width: `${downloadProgress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                  <span className="text-[9px] font-mono text-gray-400 block text-center truncate">{downloadStepText}</span>
                </div>
              )}
            </div>

            {/* Pitch request */}
            <button
              onClick={() => {
                setModalOpen(true);
                setFormSubmitted(false);
              }}
              className="px-6 py-4 neon-btn text-brand-dark font-sans font-bold text-sm rounded-full flex items-center justify-center space-x-2.5 cursor-pointer"
              id="venture-btn-pitch"
            >
              <Calendar className="w-4 h-4" />
              <span>Назначить Pitch Meeting</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

          </div>

        </div>

      </div>

      {/* Modern Pitch Modal Window Screen */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop filter blur */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
              id="pitch-modal-backdrop"
            />

            {/* Modal Body Container */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="glass-panel-neon border border-brand-neon/30 rounded-2xl max-w-lg w-full overflow-hidden relative z-10 shadow-2xl bg-black"
              id="pitch-modal-body"
            >
              {/* Close Button */}
              <button 
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg bg-brand-gray hover:bg-zinc-800 border border-white/5 text-gray-400 hover:text-white transition-all cursor-pointer"
                id="pitch-modal-close"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-6 sm:p-8 space-y-6">
                
                {/* Modal Header */}
                <div className="space-y-1.5 border-b border-white/5 pb-4">
                  <div className="flex items-center space-x-2 text-brand-neon">
                    <Calendar className="w-5 h-5 animate-pulse" />
                    <span className="text-xs font-mono font-bold uppercase tracking-wider">Инвестиционный запрос</span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-white uppercase">Назначить Pitch Meeting</h3>
                  <p className="text-xs text-brand-text-muted font-sans font-light">
                    Заполните форму аккредитации инвестора. СЕО стартапа свяжется с вами по электронной почте для согласования времени видеоконференции (Google Meet / Zoom).
                  </p>
                </div>

                <AnimatePresence mode="wait">
                  {!formSubmitted ? (
                    <form onSubmit={handleInvestorSubmit} className="space-y-4" id="pitch-modal-form">
                      
                      {/* Name */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-brand-text-muted uppercase">Представитель (ФИО):</label>
                        <input 
                          type="text" 
                          required
                          value={investorForm.name}
                          onChange={(e) => setInvestorForm(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="Смирнов Александр Викторович"
                          className="w-full bg-brand-gray/50 border border-white/10 focus:border-brand-neon/50 px-3.5 py-2.5 rounded text-sm text-white outline-none transition-all"
                          id="pitch-input-name"
                        />
                        {formErrors.name && <span className="text-2xs text-red-400 font-mono">{formErrors.name}</span>}
                      </div>

                      {/* Email */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-brand-text-muted uppercase">Электронная почта (Email):</label>
                        <input 
                          type="email" 
                          required
                          value={investorForm.email}
                          onChange={(e) => setInvestorForm(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="smirnov@vcfund.com"
                          className="w-full bg-brand-gray/50 border border-white/10 focus:border-brand-neon/50 px-3.5 py-2.5 rounded text-sm text-white outline-none transition-all"
                          id="pitch-input-email"
                        />
                        {formErrors.email && <span className="text-2xs text-red-400 font-mono">{formErrors.email}</span>}
                      </div>

                      {/* Company Name */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-brand-text-muted uppercase">Инвестиционный Фонд / Синдикат:</label>
                        <input 
                          type="text" 
                          required
                          value={investorForm.company}
                          onChange={(e) => setInvestorForm(prev => ({ ...prev, company: e.target.value }))}
                          placeholder="Runa Capital / Redline Ventures"
                          className="w-full bg-brand-gray/50 border border-white/10 focus:border-brand-neon/50 px-3.5 py-2.5 rounded text-sm text-white outline-none transition-all"
                          id="pitch-input-company"
                        />
                        {formErrors.company && <span className="text-2xs text-red-400 font-mono">{formErrors.company}</span>}
                      </div>

                      {/* Investment ticket */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-brand-text-muted uppercase">Планируемый тикет инвестиций:</label>
                        <select 
                          value={investorForm.investmentTicket}
                          onChange={(e) => setInvestorForm(prev => ({ ...prev, investmentTicket: e.target.value }))}
                          className="w-full bg-brand-gray border border-white/10 focus:border-brand-neon/50 px-3.5 py-2.5 rounded text-sm text-white outline-none transition-all cursor-pointer"
                          id="pitch-select-ticket"
                        >
                          <option value="100k-500k" className="bg-zinc-950">$100k — $500k</option>
                          <option value="500k-2m" className="bg-zinc-950">$500k — $2M (Co-Lead)</option>
                          <option value="2m-plus" className="bg-zinc-950">$2M+ (Lead Investor)</option>
                        </select>
                      </div>

                      {/* Message / Questions */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-brand-text-muted uppercase">Сопроводительный комментарий (опционально):</label>
                        <textarea 
                          rows={3}
                          value={investorForm.message}
                          onChange={(e) => setInvestorForm(prev => ({ ...prev, message: e.target.value }))}
                          placeholder="Будем рады взглянуть на когортный анализ краудфандинга и текущий роадмап сертификации..."
                          className="w-full bg-brand-gray/50 border border-white/10 focus:border-brand-neon/50 px-3.5 py-2.5 rounded text-sm text-white outline-none transition-all resize-none font-sans"
                          id="pitch-input-message"
                        />
                      </div>

                      {/* Modal Submit controls */}
                      <div className="pt-4 border-t border-white/5 flex space-x-3">
                        <button
                          type="button"
                          onClick={() => setModalOpen(false)}
                          className="flex-1 py-3 bg-brand-gray hover:bg-zinc-900 border border-white/10 text-white font-sans font-medium text-xs rounded uppercase tracking-wider cursor-pointer transition-all"
                          id="pitch-btn-cancel"
                        >
                          Закрыть
                        </button>
                        
                        <button
                          type="submit"
                          disabled={formSubmitting}
                          className="flex-1 py-3 bg-brand-neon hover:bg-brand-neon-hover text-brand-dark font-sans font-bold text-xs rounded uppercase tracking-wider cursor-pointer transition-all flex items-center justify-center space-x-1.5"
                          id="pitch-btn-submit"
                        >
                          {formSubmitting ? (
                            <span>Проверка...</span>
                          ) : (
                            <>
                              <span>Отправить</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </>
                          )}
                        </button>
                      </div>

                    </form>
                  ) : (
                    // Success pitch meeting registration
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-6 space-y-4"
                      id="pitch-success-message"
                    >
                      <div className="w-12 h-12 rounded-full bg-brand-neon/10 border border-brand-neon flex items-center justify-center mx-auto">
                        <Check className="w-6 h-6 text-brand-neon" />
                      </div>
                      
                      <div className="space-y-1.5">
                        <h4 className="font-display font-bold text-white text-lg uppercase">Заявка успешно принята!</h4>
                        <p className="text-xs text-brand-text-muted font-sans max-w-xs mx-auto leading-relaxed">
                          Меморандум и календарь бронирования Pitch Meeting направлены на указанный адрес: <br />
                          <strong className="text-white font-semibold">{investorForm.email}</strong>.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setModalOpen(false);
                          setInvestorForm({ name: '', email: '', company: '', investmentTicket: '100k-500k', message: '' });
                        }}
                        className="px-6 py-2 bg-brand-neon text-brand-dark font-mono text-2xs uppercase tracking-wider rounded font-bold hover:bg-brand-neon-hover transition-all cursor-pointer"
                        id="pitch-btn-success-close"
                      >
                        Вернуться на портал
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
