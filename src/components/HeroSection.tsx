/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Shield, Sparkles, Activity, Eye, Zap, Flame, Wind, Radio } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import ThreeModel from './ThreeModel';

interface HeroSectionProps {
  onPreOrderClick: () => void;
}

const dict = {
  ru: {
    badge: 'Bio-Guard V4.0 — Спящий Агент',
    title: (
      <>
        Первый в мире <br />
        <span className="neon-text font-medium">биомиметический щит</span> <br />
        для дома и природы
      </>
    ),
    desc: 'Безопасная экосистема защиты от насекомых, вдохновленная самой природой. Никакой химии. Умное климатическое решение, нейтрализующее москитов, клещей и гнуса на площади до 1000 м².',
    f1: 'Экологически безопасно (0% химии)',
    f2: 'Активная защита от клещей',
    f3: 'Умный радиус до 100 метров',
    f4: 'Бесшумная турбина Dyson-style',
    preorder: 'Оформить предзаказ',
    tech: 'Технологии щита',
    simTitle: 'Биомиметический симулятор купола',
    simSub: '3D Вектор защиты в реальном времени',
    active: '● АКТИВЕН',
    inactive: '○ ВЫКЛ',
    camping: 'Кемпинг',
    home: 'Дом',
    radiusLabel: 'Радиус защиты:',
    freqLabel: 'Импульсы биомимикрии:',
    syncLabel: 'Режим биосинхронизации (Биомимикрия):',
    acoustic: 'Акустический',
    warmth: 'Тепловой',
    carbon: 'Углекислый газ',
    radiusUnit: 'м²',
    freqUnit: 'Гц'
  },
  en: {
    badge: 'Bio-Guard V4.0 — Sleeper Agent',
    title: (
      <>
        The world's first <br />
        <span className="neon-text font-medium">biomimetic shield</span> <br />
        for home & nature
      </>
    ),
    desc: 'A safe, nature-inspired insect protection ecosystem. Zero chemicals. A smart climate-based solution that neutralizes mosquitoes, ticks, and midges up to 1000 m².',
    f1: 'Eco-friendly (0% chemicals)',
    f2: 'Active tick protection',
    f3: 'Smart radius up to 100 meters',
    f4: 'Whisper-quiet Dyson-style turbine',
    preorder: 'Pre-order Now',
    tech: 'Shield Tech',
    simTitle: 'Biomimetic Dome Simulator',
    simSub: '3D Real-time Protection Vector',
    active: '● ACTIVE',
    inactive: '○ OFF',
    camping: 'Camping',
    home: 'Home',
    radiusLabel: 'Protection radius:',
    freqLabel: 'Biomimicry pulses:',
    syncLabel: 'Biosync Mode (Biomimicry):',
    acoustic: 'Acoustic',
    warmth: 'Thermal',
    carbon: 'Carbon dioxide',
    radiusUnit: 'm²',
    freqUnit: 'Hz'
  }
};

export default function HeroSection({ onPreOrderClick }: HeroSectionProps) {
  const { language } = useLanguage();
  const [radius, setRadius] = useState<number>(65);
  const [frequency, setFrequency] = useState<number>(5);
  const [mimicryType, setMimicryType] = useState<'acoustic' | 'warmth' | 'carbon'>('acoustic');
  const [activeSignal, setActiveSignal] = useState<boolean>(true);

  const t = dict[language];

  // Parallax Scroll logic for 3D depth
  const { scrollY } = useScroll();

  // Background layers scrolling at different relative speeds (Parallax)
  const yBg1 = useTransform(scrollY, [0, 1000], [0, -120]);
  const yBg2 = useTransform(scrollY, [0, 1000], [0, 80]);
  
  // Midground floating biomimetic shields/particles scrolling faster
  const yFloat1 = useTransform(scrollY, [0, 1000], [0, -260]);
  const yFloat2 = useTransform(scrollY, [0, 1000], [0, -160]);
  const yFloat3 = useTransform(scrollY, [0, 1000], [0, -380]);
  
  // Rotations synchronized with scrolling
  const rotate1 = useTransform(scrollY, [0, 1000], [0, 90]);
  const rotate2 = useTransform(scrollY, [0, 1000], [0, -60]);

  return (
    <section className="relative min-h-screen pt-24 pb-16 flex flex-col justify-center overflow-hidden bg-brand-dark bg-grid-pattern" id="hero">
      
      {/* --- PARALLAX BACKGROUND LAYERS --- */}
      
      {/* 1. Deep Ambient Lights (Slower) */}
      <motion.div 
        style={{ y: yBg1 }}
        className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-brand-neon/10 blur-[110px] pointer-events-none" 
      />
      <motion.div 
        style={{ y: yBg2 }}
        className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[450px] h-[450px] rounded-full bg-blue-500/5 blur-[130px] pointer-events-none" 
      />

      {/* 2. Floating Biomimetic Shield Ring 1 (Midground, Medium-Fast) */}
      <motion.div 
        style={{ y: yFloat1, rotate: rotate1 }}
        className="absolute top-[15%] right-[10%] w-72 h-72 rounded-full border border-brand-neon/15 flex items-center justify-center pointer-events-none z-0 hidden md:flex"
      >
        <div className="w-48 h-48 rounded-full border border-dashed border-brand-neon/10 flex items-center justify-center">
          <div className="w-6 h-6 rounded-full bg-brand-neon/20 border border-brand-neon/40 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-brand-neon animate-ping" />
          </div>
        </div>
        {/* Orbiting node */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-brand-neon border border-white/20 shadow-[0_0_10px_#deff9a]" />
      </motion.div>

      {/* 3. Floating Biomimetic Shield Ring 2 (Slower, Left Side) */}
      <motion.div 
        style={{ y: yFloat2, rotate: rotate2 }}
        className="absolute bottom-[20%] left-[5%] w-96 h-96 rounded-full border border-white/5 flex items-center justify-center pointer-events-none z-0 hidden lg:flex"
      >
        <div className="w-80 h-80 rounded-full border border-dashed border-white/5 flex items-center justify-center">
          <div className="w-4 h-4 rounded-full bg-blue-500/10 border border-blue-500/30" />
        </div>
        {/* Orbiting nodes */}
        <div className="absolute bottom-12 right-12 w-2.5 h-2.5 rounded-full bg-blue-400 opacity-60" />
        <div className="absolute top-12 left-12 w-2.5 h-2.5 rounded-full bg-[#deff9a] opacity-40" />
      </motion.div>

      {/* 4. Tiny Floating Bio-Sensors/Particles (Fastest, Foreground Depth) */}
      <motion.div 
        style={{ y: yFloat3 }}
        className="absolute top-[40%] left-[15%] w-3 h-3 rounded-full bg-brand-neon/60 blur-[1px] pointer-events-none z-0 shadow-[0_0_8px_#deff9a]"
      />
      <motion.div 
        style={{ y: yFloat1 }}
        className="absolute top-[70%] left-[40%] w-2 h-2 rounded-full bg-blue-400/50 pointer-events-none z-0"
      />
      <motion.div 
        style={{ y: yFloat3 }}
        className="absolute bottom-[10%] right-[30%] w-4 h-4 rounded-full bg-brand-neon/40 blur-[1px] pointer-events-none z-0"
      />
      <motion.div 
        style={{ y: yFloat2 }}
        className="absolute top-[25%] right-[45%] w-2.5 h-2.5 rounded-full bg-white/20 pointer-events-none z-0"
      />

      {/* ---------------------------------- */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content Block */}
          <div className="lg:col-span-7 flex flex-col space-y-8" id="hero-text-container">
            {/* Tag / Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 self-start bg-brand-gray/80 border border-brand-neon/20 px-3.5 py-1.5 rounded-full backdrop-blur-md"
              id="hero-badge"
            >
              <Sparkles className="w-4 h-4 text-brand-neon animate-pulse" />
              <span className="text-xs font-mono tracking-wider uppercase text-brand-neon font-medium">{t.badge}</span>
            </motion.div>

            {/* H1 Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-light leading-[1.1] tracking-tight uppercase"
              id="hero-title"
            >
              {t.title}
            </motion.h1>

            {/* Description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-base sm:text-lg text-gray-400 max-w-xl font-sans font-light leading-relaxed"
              id="hero-desc"
            >
              {t.desc}
            </motion.p>

            {/* Highlight bullets */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md pt-2"
              id="hero-features-grid"
            >
              <div className="flex items-center space-x-3 text-sm text-gray-300">
                <div className="w-2 h-2 rounded-full bg-brand-neon" />
                <span>{t.f1}</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-300">
                <div className="w-2 h-2 rounded-full bg-brand-neon" />
                <span>{t.f2}</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-300">
                <div className="w-2 h-2 rounded-full bg-brand-neon" />
                <span>{t.f3}</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-300">
                <div className="w-2 h-2 rounded-full bg-brand-neon" />
                <span>{t.f4}</span>
              </div>
            </motion.div>

            {/* CTA Controls */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4"
              id="hero-cta"
            >
              <button 
                id="hero-preorder-btn"
                onClick={onPreOrderClick}
                className="relative px-8 py-4 neon-btn text-brand-dark font-sans font-bold text-xs rounded-full text-center tracking-widest uppercase transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer animate-pulse-glow"
              >
                {t.preorder}
              </button>
              <a 
                id="hero-learn-more-btn"
                href="#simulator" 
                className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-sans font-medium rounded-full text-center tracking-wide transition-all duration-300 backdrop-blur-md"
              >
                {t.tech}
              </a>
            </motion.div>
          </div>

          {/* Interactive Dome Simulation Model Block */}
          <div className="lg:col-span-5 flex flex-col" id="hero-simulator-container">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="glass-panel rounded-2xl border border-white/10 p-6 flex flex-col space-y-6 shadow-2xl relative"
              id="hero-sim-card"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-brand-neon/10 border border-brand-neon/20">
                    <Shield className="w-5 h-5 text-brand-neon" />
                  </div>
                  <div>
                    <h3 className="font-display font-medium text-white text-sm uppercase tracking-wider">{t.simTitle}</h3>
                    <p className="text-xs text-brand-text-muted font-mono">{t.simSub}</p>
                  </div>
                </div>
                
                {/* Active switch */}
                <button 
                  onClick={() => setActiveSignal(!activeSignal)}
                  className={`px-2.5 py-1 rounded text-2xs font-mono border uppercase cursor-pointer transition-all ${
                    activeSignal 
                      ? 'bg-brand-neon/10 border-brand-neon/30 text-brand-neon' 
                      : 'bg-red-500/10 border-red-500/20 text-red-400'
                  }`}
                  id="hero-sim-toggle-status"
                >
                  {activeSignal ? t.active : t.inactive}
                </button>
              </div>

              {/* Visual Dome Simulation Screen with Interactive 3D Three.js Model */}
              <div className="h-64 relative bg-black/60 rounded-xl overflow-hidden border border-white/5 flex items-center justify-center" id="hero-threejs-dome-screen">
                {/* 3D ThreeJS Scene representation of Bio-Guard */}
                <div className="absolute inset-0 z-0">
                  <ThreeModel 
                    activeSignal={activeSignal} 
                    mimicryType={mimicryType} 
                    radius={radius} 
                    frequency={frequency} 
                  />
                </div>

                {/* Visual grid overlay */}
                <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none z-10" />

                {/* HUD Overlay Label */}
                <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-md border border-white/5 px-2 py-1 rounded text-[9px] font-mono text-gray-400 uppercase tracking-widest z-10">
                  System: Interactive WebGL
                </div>

                {/* Mock environment background graphics */}
                <div className="absolute bottom-3 left-3 bg-black/40 backdrop-blur-md border border-white/5 px-2.5 py-1 rounded-md text-center opacity-70 z-10">
                  <span className="text-[10px] mr-1">🏕️</span>
                  <span className="text-[8px] font-mono text-white/80">{t.camping}</span>
                </div>
                <div className="absolute bottom-3 right-3 bg-black/40 backdrop-blur-md border border-white/5 px-2.5 py-1 rounded-md text-center opacity-70 z-10">
                  <span className="text-[10px] mr-1">🏡</span>
                  <span className="text-[8px] font-mono text-white/80">{t.home}</span>
                </div>

                {/* Target central device label overlay */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#deff9a]/10 border border-[#deff9a]/20 px-3 py-1 rounded-full text-[9px] font-mono text-[#deff9a] uppercase tracking-wider z-10">
                  Bio-Guard V4.0 Model
                </div>

                {/* Dome active scanner line overlay */}
                {activeSignal && (
                  <motion.div 
                    className="absolute bottom-4 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-[#deff9a] to-transparent z-10"
                    animate={{ y: [-150, 10] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  />
                )}
              </div>

              {/* Simulation Interactive Sliders */}
              <div className="space-y-4" id="hero-sim-sliders">
                {/* Slider 1: Radius */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-brand-text-muted flex items-center gap-1">
                      <Radio className="w-3.5 h-3.5 text-brand-neon" />
                      {t.radiusLabel}
                    </span>
                    <span className="text-white font-medium">{radius} {t.radiusUnit}</span>
                  </div>
                  <input 
                    type="range" 
                    min="15" 
                    max="100" 
                    value={radius} 
                    onChange={(e) => setRadius(parseInt(e.target.value))}
                    disabled={!activeSignal}
                    className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-brand-neon disabled:opacity-30 disabled:cursor-not-allowed"
                    id="hero-radius-slider"
                  />
                </div>

                {/* Slider 2: Frequency */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-brand-text-muted flex items-center gap-1">
                      <Activity className="w-3.5 h-3.5 text-brand-neon" />
                      {t.freqLabel}
                    </span>
                    <span className="text-white font-medium">{frequency} {t.freqUnit}</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="10" 
                    value={frequency} 
                    onChange={(e) => setFrequency(parseInt(e.target.value))}
                    disabled={!activeSignal}
                    className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-brand-neon disabled:opacity-30 disabled:cursor-not-allowed"
                    id="hero-freq-slider"
                  />
                </div>

                {/* Mimicry Type selector tabs */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-brand-text-muted">{t.syncLabel}</label>
                  <div className="grid grid-cols-3 gap-2" id="hero-mimicry-selector">
                    
                    {/* Acoustic */}
                    <button
                      onClick={() => setMimicryType('acoustic')}
                      disabled={!activeSignal}
                      className={`py-2 px-1.5 rounded-lg border flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                        mimicryType === 'acoustic'
                          ? 'bg-brand-neon/10 border-brand-neon/40 text-brand-neon'
                          : 'bg-brand-gray/30 border-white/5 text-gray-400 hover:border-white/10'
                      } disabled:opacity-30 disabled:cursor-not-allowed`}
                      id="hero-mimicry-acoustic-btn"
                    >
                      <Radio className="w-3.5 h-3.5 mb-1" />
                      <span className="text-[10px] font-sans font-medium">{t.acoustic}</span>
                    </button>

                    {/* Warmth */}
                    <button
                      onClick={() => setMimicryType('warmth')}
                      disabled={!activeSignal}
                      className={`py-2 px-1.5 rounded-lg border flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                        mimicryType === 'warmth'
                          ? 'bg-red-500/10 border-red-500/30 text-red-400'
                          : 'bg-brand-gray/30 border-white/5 text-gray-400 hover:border-white/10'
                      } disabled:opacity-30 disabled:cursor-not-allowed`}
                      id="hero-mimicry-warmth-btn"
                    >
                      <Flame className="w-3.5 h-3.5 mb-1" />
                      <span className="text-[10px] font-sans font-medium">{t.warmth}</span>
                    </button>

                    {/* Carbon */}
                    <button
                      onClick={() => setMimicryType('carbon')}
                      disabled={!activeSignal}
                      className={`py-2 px-1.5 rounded-lg border flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                        mimicryType === 'carbon'
                          ? 'bg-purple-500/10 border-purple-500/30 text-purple-400'
                          : 'bg-brand-gray/30 border-white/5 text-gray-400 hover:border-white/10'
                      } disabled:opacity-30 disabled:cursor-not-allowed`}
                      id="hero-mimicry-carbon-btn"
                    >
                      <Wind className="w-3.5 h-3.5 mb-1" />
                      <span className="text-[10px] font-sans font-medium">{t.carbon}</span>
                    </button>
                    
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
