/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Radio, Flame, Eye, Wind, Play, RotateCcw, Volume2, ShieldCheck, Activity } from 'lucide-react';
import { SimStage } from '../types';

export default function TechSimulator() {
  const [activeStageId, setActiveStageId] = useState<string>('radar');
  const [simulationActive, setSimulationActive] = useState<boolean>(true);
  const [fanSpeed, setFanSpeed] = useState<number>(3); // For stage 4 vacuum turbine
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);

  const stages: SimStage[] = [
    {
      id: 'radar',
      num: 1,
      title: 'Акустический Радар',
      subTitle: 'Микрофонный пеленгатор крыльев',
      techName: 'Wingbeat Resonance Frequency Scanner',
      description: 'Ультрачувствительная сетка конденсаторных микрофонов сканирует частоты биения крыльев насекомых в реальном времени. Интеллектуальный процессор отсекает шум дождя и ветра, мгновенно вычисляя азимут цели.',
      metric: '830 Гц',
      metricLabel: 'Биение крыльев москита',
      status: 'Сканирование эфира...'
    },
    {
      id: 'mimicry',
      num: 2,
      title: 'Био-Мимикрия (Тепло)',
      subTitle: 'Тепловой излучатель и CO₂-синтез',
      techName: 'Mammalian Thermal Signature Mimic',
      description: 'Генерирует идеальную пульсирующую тепловую карту человеческого тела (36.6°C) и синтезирует микродозы углекислого газа, имитируя влажный выдох живого организма. Насекомые принимают прибор за идеальную цель.',
      metric: '36.6°С',
      metricLabel: 'Имитация тепла эпителия',
      status: 'Излучение калибровано'
    },
    {
      id: 'trigger',
      num: 3,
      title: 'Оптический Триггер',
      subTitle: 'ИК-приманка нового поколения',
      techName: 'Phototaxis Optical Targeting Matrix',
      description: 'Инфракрасные светодиоды специального спектра излучают калиброванные световые триггеры, воздействующие напрямую на фасеточные глаза насекомых. Оптический капкан гарантирует, что цель подлетит вплотную к заборнику.',
      metric: '365 нм',
      metricLabel: 'УФ/ИК-длина волны',
      status: 'Лазерное наведение активно'
    },
    {
      id: 'vacuum',
      num: 4,
      title: 'Вакуумный Вдох',
      subTitle: 'Бесшумная центробежная турбина',
      techName: 'Cyclone Suction Vortex Inhaler',
      description: 'Центробежная турбина Dyson-style создает вихревой поток затягивающего воздуха. Насекомые, подлетевшие к тепловой приманке, мгновенно всасываются внутрь ловушки и попадают в экологичный биоразлагаемый контейнер.',
      metric: '4200 RPM',
      metricLabel: 'Частота вращения лопастей',
      status: 'Турбина запущена'
    }
  ];

  const activeStage = stages.find(s => s.id === activeStageId) || stages[0];

  return (
    <section className="py-24 bg-black relative overflow-hidden" id="simulator">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-brand-neon/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <span className="text-xs font-mono text-brand-neon uppercase tracking-widest">Шаг 3: Как это работает</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2 uppercase">
              Интерактивный симулятор <br />
              <span className="text-brand-neon glow-neon-text">активного защитного щита</span>
            </h2>
            <p className="text-brand-text-muted mt-4 font-sans font-light">
              Нажмите на любой из четырех этапов работы Bio-Guard на таймлайне ниже, чтобы увидеть визуализацию физических процессов и поведение прибора.
            </p>
          </div>
          
          <div className="mt-6 md:mt-0 flex items-center space-x-3 bg-brand-gray/50 border border-white/5 p-2 rounded-xl backdrop-blur-md">
            <button 
              onClick={() => setSimulationActive(!simulationActive)}
              className={`p-2 rounded-lg transition-all ${simulationActive ? 'bg-brand-neon/10 text-brand-neon border border-brand-neon/20' : 'bg-neutral-800 text-neutral-500 border border-transparent'}`}
              title={simulationActive ? "Поставить симуляцию на паузу" : "Запустить симуляцию"}
              id="sim-btn-play"
            >
              <Play className={`w-4 h-4 ${simulationActive ? 'animate-pulse' : ''}`} />
            </button>
            <button 
              onClick={() => {
                setActiveStageId('radar');
                setSimulationActive(true);
              }}
              className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 border border-transparent transition-all"
              title="Сбросить цикл симуляции"
              id="sim-btn-reset"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-2 rounded-lg transition-all ${soundEnabled ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-neutral-800 text-neutral-500 border border-transparent'}`}
              title={soundEnabled ? "Выключить звук прибора" : "Включить эмуляцию звука (&lt;18 дБ)"}
              id="sim-btn-sound"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: Interactive Timeline Selection */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4" id="sim-timeline">
            <div className="space-y-4">
              {stages.map((stage) => {
                const isActive = stage.id === activeStageId;
                
                const getIcon = (id: string, active: boolean) => {
                  const sizeClass = "w-5 h-5";
                  const colorClass = active ? "text-brand-neon" : "text-brand-text-muted group-hover:text-white";
                  switch (id) {
                    case 'radar': return <Radio className={`${sizeClass} ${colorClass}`} />;
                    case 'mimicry': return <Flame className={`${sizeClass} ${colorClass}`} />;
                    case 'trigger': return <Eye className={`${sizeClass} ${colorClass}`} />;
                    case 'vacuum': return <Wind className={`${sizeClass} ${colorClass}`} />;
                    default: return <Radio className={`${sizeClass} ${colorClass}`} />;
                  }
                };

                return (
                  <button
                    key={stage.id}
                    onClick={() => {
                      setActiveStageId(stage.id);
                      setSimulationActive(true);
                    }}
                    className={`w-full text-left p-5 rounded-2xl transition-all duration-300 cursor-pointer group relative flex items-start space-x-4 ${
                      isActive 
                        ? 'glass-panel-neon glow-neon' 
                        : 'glass-panel hover:bg-white/10'
                    }`}
                    id={`sim-stage-tab-${stage.id}`}
                  >
                    {/* Left Timeline Connection Line */}
                    <div className="absolute left-[27px] top-[54px] bottom-[-22px] w-[1px] bg-white/5 group-last:hidden" />

                    {/* Step Icon Badge */}
                    <div className={`p-3 rounded-xl border flex-shrink-0 transition-all ${
                      isActive 
                        ? 'bg-brand-neon/10 border-brand-neon/30' 
                        : 'bg-brand-gray border-white/5'
                    }`}>
                      {getIcon(stage.id, isActive)}
                    </div>

                    {/* Text Details */}
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xs font-mono text-brand-neon uppercase tracking-wider">Этап 0{stage.num}</span>
                        {isActive && <span className="w-1.5 h-1.5 rounded-full bg-brand-neon animate-ping" />}
                      </div>
                      <h3 className={`font-display font-semibold transition-colors ${isActive ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>
                        {stage.title}
                      </h3>
                      <p className="text-xs text-brand-text-muted font-sans font-light">
                        {stage.subTitle}
                      </p>
                    </div>

                    {/* Stage Indicator Glow Dot */}
                    {isActive && (
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-brand-neon" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Quick Status Bar */}
            <div className="p-4 bg-brand-card border border-white/5 rounded-2xl flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-2.5 h-2.5 rounded-full bg-brand-neon animate-pulse" />
                <span className="text-xs font-mono text-brand-text-muted uppercase">Процессор Bio-Guard Core:</span>
              </div>
              <span className="text-xs font-mono text-brand-neon glow-neon-text font-medium">{activeStage.status}</span>
            </div>
          </div>

          {/* Right Block: Screen Visualization Terminal */}
          <div className="lg:col-span-7 flex flex-col" id="sim-visualization-terminal">
            <div className="glass-panel-neon rounded-2xl border border-brand-neon/20 p-6 flex flex-col h-full justify-between shadow-2xl relative overflow-hidden">
              {/* Glass decorative overlay */}
              <div className="absolute inset-x-0 top-0 h-[150px] bg-gradient-to-b from-brand-neon/[0.03] to-transparent pointer-events-none" />
              
              {/* Terminal Screen Header */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6 z-10">
                <div className="flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-brand-neon animate-pulse" />
                  <span className="text-xs font-mono text-white/80 uppercase tracking-widest">Визуализатор полей и волн</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-neon animate-pulse" />
                </div>
              </div>

              {/* Dynamic Interactive Visualizations for each stage */}
              <div className="flex-1 min-h-[280px] rounded-xl bg-black/80 border border-white/5 relative overflow-hidden flex items-center justify-center p-6 mb-6">
                
                {/* Simulated Wave Sound HUD */}
                {soundEnabled && (
                  <div className="absolute top-4 left-4 flex items-center space-x-1 z-20">
                    <Volume2 className="w-3.5 h-3.5 text-blue-400" />
                    <span className="text-[10px] font-mono text-blue-400">Шепот вентилятора &lt;18дБ</span>
                    <div className="flex space-x-0.5 items-end h-3">
                      <div className="w-0.5 bg-blue-400 animate-[pulse_1s_infinite_0.1s] h-1" />
                      <div className="w-0.5 bg-blue-400 animate-[pulse_1s_infinite_0.3s] h-3" />
                      <div className="w-0.5 bg-blue-400 animate-[pulse_1s_infinite_0.5s] h-2" />
                    </div>
                  </div>
                )}

                {/* Background grid */}
                <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

                {/* Floating Neon Indicator Dots Pulsing in Sync */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                  {[
                    { id: 'p1', top: '15%', left: '20%' },
                    { id: 'p2', top: '25%', right: '15%' },
                    { id: 'p3', bottom: '30%', left: '12%' },
                    { id: 'p4', bottom: '22%', right: '18%' },
                    { id: 'p5', top: '50%', left: '8%' },
                    { id: 'p6', bottom: '50%', right: '8%' },
                  ].map((dot) => {
                    const getDotColor = () => {
                      switch (activeStageId) {
                        case 'radar': return 'bg-brand-neon shadow-[0_0_12px_rgba(222,255,154,0.8)]';
                        case 'mimicry': return 'bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.8)]';
                        case 'trigger': return 'bg-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.8)]';
                        case 'vacuum': return 'bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.8)]';
                        default: return 'bg-brand-neon shadow-[0_0_12px_rgba(222,255,154,0.8)]';
                      }
                    };

                    return (
                      <div
                        key={dot.id}
                        className="absolute"
                        style={{
                          top: dot.top,
                          left: dot.left,
                          right: 'right' in dot ? dot.right : undefined,
                          bottom: 'bottom' in dot ? dot.bottom : undefined,
                        }}
                      >
                        {/* Core pulsing dot */}
                        <motion.div
                          animate={{
                            scale: simulationActive ? [1, 1.4, 1] : 1,
                            opacity: simulationActive ? [0.4, 1, 0.4] : 0.6,
                          }}
                          transition={{
                            repeat: Infinity,
                            duration: 1.6,
                            delay: 0, // Uniform delay for perfect synchronized pulsing
                            ease: "easeInOut",
                          }}
                          className={`w-2 h-2 rounded-full ${getDotColor()} transition-colors duration-500`}
                        />

                        {/* Outer expanding ripple ring triggered on stage click/change */}
                        <motion.div
                          key={`${activeStageId}-${dot.id}`}
                          initial={{ scale: 0.5, opacity: 0.8 }}
                          animate={{ scale: 3.5, opacity: 0 }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className="absolute inset-0 -m-1 rounded-full border border-current opacity-0 text-inherit pointer-events-none"
                          style={{
                            borderColor: activeStageId === 'radar' ? '#deff9a' : 
                                         activeStageId === 'mimicry' ? '#ef4444' : 
                                         activeStageId === 'trigger' ? '#a855f7' : '#60a5fa'
                          }}
                        />
                      </div>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  
                  {/* Stage 1: RADAR / MIC */}
                  {activeStageId === 'radar' && (
                    <motion.div
                      key="radar-visual"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      {/* Scanning radar circles */}
                      <div className="relative w-56 h-56 border border-brand-neon/10 rounded-full flex items-center justify-center">
                        <div className="absolute w-44 h-44 border border-brand-neon/20 rounded-full" />
                        <div className="absolute w-32 h-32 border border-brand-neon/30 rounded-full" />
                        <div className="absolute w-16 h-16 border border-brand-neon/40 rounded-full" />
                        
                        {/* Radar sweeping scan hand */}
                        {simulationActive && (
                          <motion.div 
                            className="absolute top-0 bottom-1/2 left-1/2 right-1/2 origin-bottom bg-gradient-to-t from-transparent via-brand-neon/20 to-brand-neon/60 w-[2px] z-10"
                            animate={{ rotate: [0, 360] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                          />
                        )}

                        {/* Audio resonance waves */}
                        {simulationActive && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-10 h-10 rounded-full border border-brand-neon bg-brand-neon/5 animate-radar-ping" />
                            <div className="w-10 h-10 rounded-full border border-brand-neon bg-brand-neon/5 animate-radar-ping" style={{ animationDelay: '1.5s' }} />
                          </div>
                        )}

                        {/* Core central microphone node */}
                        <div className="w-4 h-4 rounded-full bg-brand-neon border border-black shadow-lg flex items-center justify-center z-10">
                          <div className="w-1.5 h-1.5 rounded-full bg-black" />
                        </div>

                        {/* Identified mock targets */}
                        <div className="absolute top-10 left-12 flex flex-col items-start space-y-0.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                          <span className="text-[8px] font-mono text-red-400 bg-red-500/10 border border-red-500/20 px-1 rounded">MOSQ_ANOPH_830HZ</span>
                        </div>
                        <div className="absolute bottom-16 right-10 flex flex-col items-start space-y-0.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" style={{ animationDelay: '2s' }} />
                          <span className="text-[8px] font-mono text-red-400 bg-red-500/10 border border-red-500/20 px-1 rounded">CULEX_T_640HZ</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Stage 2: MIMICRY / HEAT */}
                  {activeStageId === 'mimicry' && (
                    <motion.div
                      key="mimicry-visual"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      {/* Thermographic heat map aura */}
                      <div className="relative w-64 h-64 flex items-center justify-center">
                        {/* Thermal waves */}
                        {[...Array(4)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute rounded-full"
                            style={{
                              background: 'radial-gradient(circle, rgba(239, 68, 68, 0.15) 0%, rgba(249, 115, 22, 0.05) 50%, transparent 100%)',
                              border: '1px solid rgba(239, 68, 68, 0.05)',
                            }}
                            initial={{ width: 40, height: 40, opacity: 0.8 }}
                            animate={simulationActive ? {
                              width: 240,
                              height: 240,
                              opacity: 0,
                            } : {}}
                            transition={{
                              repeat: Infinity,
                              duration: 5,
                              delay: i * 1.25,
                              ease: "easeOut"
                            }}
                          />
                        ))}

                        {/* CO2 synthesized bubbles escaping */}
                        {simulationActive && [...Array(8)].map((_, i) => (
                          <motion.div
                            key={`co2-${i}`}
                            className="absolute w-2 h-2 rounded-full border border-purple-500/40 bg-purple-500/10 flex items-center justify-center"
                            initial={{ 
                              x: (Math.random() - 0.5) * 40, 
                              y: (Math.random() - 0.5) * 40,
                              scale: 0.5,
                              opacity: 0.8
                            }}
                            animate={{ 
                              x: (Math.random() - 0.5) * 180, 
                              y: (Math.random() - 0.5) * 180,
                              scale: 1.5,
                              opacity: 0
                            }}
                            transition={{ 
                              repeat: Infinity, 
                              duration: 3 + Math.random() * 2,
                              delay: i * 0.4,
                              ease: "easeOut"
                            }}
                          >
                            <span className="text-[4px] text-purple-300 font-mono scale-70">CO₂</span>
                          </motion.div>
                        ))}

                        {/* Core Mammalian Heat Emitting Cylinder */}
                        <motion.div 
                          className="w-16 h-16 rounded-full bg-gradient-to-r from-red-600 via-orange-500 to-red-500 border border-red-400 flex items-center justify-center shadow-2xl z-10"
                          animate={simulationActive ? {
                            scale: [0.95, 1.05, 0.95],
                            boxShadow: [
                              "0 0 20px rgba(239, 68, 68, 0.4)",
                              "0 0 40px rgba(249, 115, 22, 0.6)",
                              "0 0 20px rgba(239, 68, 68, 0.4)"
                            ]
                          } : {}}
                          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                        >
                          <Flame className="w-8 h-8 text-white animate-pulse" />
                        </motion.div>

                        <div className="absolute top-4 right-4 bg-red-950/40 border border-red-500/30 px-2 py-1 rounded text-2xs font-mono text-red-400">
                          ТЕМПЕРАТУРА СЕРДЕЧНИКА: 36.6°C
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Stage 3: TRIGGER / LIGHT */}
                  {activeStageId === 'trigger' && (
                    <motion.div
                      key="trigger-visual"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      {/* Aiming crosshair HUD */}
                      <div className="relative w-64 h-64 flex items-center justify-center">
                        <div className="absolute inset-10 border border-dashed border-purple-500/30 rounded-lg" />
                        <div className="absolute w-8 h-[1px] bg-purple-500" />
                        <div className="absolute h-8 w-[1px] bg-purple-500" />

                        {/* Interactive scanning rays */}
                        {simulationActive && (
                          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 250 250">
                            {/* Targeted Laser lines */}
                            <motion.line 
                              x1="125" y1="125" x2="60" y2="70" 
                              stroke="#c084fc" strokeWidth="1.5" 
                              strokeDasharray="3,3"
                              animate={{ strokeDashoffset: [0, -10] }}
                              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                            />
                            <motion.line 
                              x1="125" y1="125" x2="190" y2="180" 
                              stroke="#c084fc" strokeWidth="1.5" 
                              strokeDasharray="3,3"
                              animate={{ strokeDashoffset: [0, -10] }}
                              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                            />

                            {/* Aim target markers */}
                            <circle cx="60" cy="70" r="8" fill="none" stroke="#ef4444" strokeWidth="1" className="animate-pulse" />
                            <circle cx="190" cy="180" r="8" fill="none" stroke="#ef4444" strokeWidth="1" className="animate-pulse" />
                            
                            <text x="65" y="62" fill="#ef4444" fontSize="7" fontFamily="monospace">LOCK_01</text>
                            <text x="195" y="175" fill="#ef4444" fontSize="7" fontFamily="monospace">LOCK_02</text>
                          </svg>
                        )}

                        {/* Core UV/IR LED lens emitter */}
                        <div className="w-14 h-14 rounded-full bg-zinc-950 border-2 border-purple-500 flex items-center justify-center z-10">
                          <motion.div 
                            className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center"
                            animate={simulationActive ? {
                              boxShadow: [
                                "0 0 10px rgba(168, 85, 247, 0.5)",
                                "0 0 25px rgba(168, 85, 247, 0.9)",
                                "0 0 10px rgba(168, 85, 247, 0.5)"
                              ]
                            } : {}}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                          >
                            <Eye className="w-4 h-4 text-white" />
                          </motion.div>
                        </div>

                        <div className="absolute bottom-4 left-4 bg-purple-950/40 border border-purple-500/30 px-2 py-1 rounded text-2xs font-mono text-purple-400">
                          СПЕКТР: 365 нм (ОПТИЧЕСКАЯ ЛОВУШКА)
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Stage 4: VACUUM / TURBINE */}
                  {activeStageId === 'vacuum' && (
                    <motion.div
                      key="vacuum-visual"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      {/* Suction Cyclone Vortex Illustration */}
                      <div className="relative w-64 h-64 flex items-center justify-center">
                        {/* Spinning cyclone spiral vector lines */}
                        {simulationActive && (
                          <motion.div 
                            className="absolute w-48 h-48 rounded-full border border-dashed border-brand-neon/30 flex items-center justify-center"
                            animate={{ rotate: [0, -360] }}
                            transition={{ repeat: Infinity, duration: 4 / (fanSpeed / 3), ease: "linear" }}
                          >
                            <div className="w-36 h-36 border border-dashed border-brand-neon/20 rounded-full flex items-center justify-center">
                              <div className="w-24 h-24 border border-dashed border-brand-neon/15 rounded-full" />
                            </div>
                          </motion.div>
                        )}

                        {/* Suction particles drawn into center */}
                        {simulationActive && [...Array(15)].map((_, i) => {
                          const angle = (i / 15) * Math.PI * 2;
                          const radiusStart = 110;
                          return (
                            <motion.div
                              key={`vortex-p-${i}`}
                              className="absolute w-1 h-1 rounded-full bg-brand-neon"
                              initial={{ 
                                x: Math.cos(angle) * radiusStart,
                                y: Math.sin(angle) * radiusStart,
                                opacity: 1,
                                scale: 1.5
                              }}
                              animate={{ 
                                x: 0,
                                y: 0,
                                opacity: 0,
                                scale: 0.2
                              }}
                              transition={{ 
                                repeat: Infinity, 
                                duration: 1.5 + Math.random() * 1.5,
                                delay: i * 0.15,
                                ease: "easeIn"
                              }}
                            />
                          );
                        })}

                        {/* Interactive Central Turbine Hub */}
                        <div className="w-20 h-20 bg-brand-gray rounded-full border-2 border-brand-neon/50 flex flex-col items-center justify-center z-10 shadow-lg relative">
                          {/* Inner spinning blade */}
                          <motion.div 
                            className="w-14 h-14 border border-white/10 rounded-full bg-black flex items-center justify-center"
                            animate={simulationActive ? { rotate: [0, 360] } : {}}
                            transition={{ repeat: Infinity, duration: 0.5 / (fanSpeed / 3), ease: "linear" }}
                          >
                            {/* Three blade segments */}
                            <div className="absolute w-1 h-12 bg-zinc-700 rounded-full" />
                            <div className="absolute w-12 h-1 bg-zinc-700 rounded-full" />
                            <div className="w-4 h-4 rounded-full bg-brand-neon flex items-center justify-center z-10 border border-black">
                              <div className="w-1 h-1 rounded-full bg-black" />
                            </div>
                          </motion.div>
                        </div>

                        {/* Interactive Turbine Control Panel inside screen */}
                        <div className="absolute bottom-4 right-4 bg-brand-gray/90 border border-white/10 p-2.5 rounded-lg flex flex-col space-y-1.5 z-20">
                          <span className="text-[9px] font-mono text-brand-text-muted">ТЯГА ТУРБИНЫ:</span>
                          <div className="flex space-x-1" id="sim-fan-speed-controls">
                            {[1, 2, 3, 4, 5].map((speed) => (
                              <button
                                key={speed}
                                onClick={() => setFanSpeed(speed)}
                                disabled={!simulationActive}
                                className={`w-5 h-4 text-[10px] font-mono rounded flex items-center justify-center cursor-pointer transition-all ${
                                  fanSpeed === speed 
                                    ? 'bg-brand-neon text-brand-dark font-bold' 
                                    : 'bg-neutral-800 text-gray-400 hover:bg-neutral-700'
                                }`}
                                id={`sim-speed-btn-${speed}`}
                              >
                                {speed}x
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>

              {/* Visualization Description Metrics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-brand-gray/30 rounded-xl border border-white/5 p-5 z-10" id="sim-stats-grid">
                
                {/* Text Explanation */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-brand-neon uppercase tracking-wider">Инженерный анализ этапа:</span>
                  <h4 className="text-sm font-display font-semibold text-white uppercase">{activeStage.techName}</h4>
                  <p className="text-xs text-brand-text-muted leading-relaxed font-sans font-light">
                    {activeStage.description}
                  </p>
                </div>

                {/* KPI metrics values */}
                <div className="grid grid-cols-2 gap-3" id="sim-metrics-subgrid">
                  <div className="bg-black/40 border border-white/5 p-3.5 rounded-lg flex flex-col justify-between">
                    <span className="text-[9px] font-mono text-brand-text-muted uppercase tracking-wider">Рабочая метрика</span>
                    <span className="text-lg font-display font-bold text-white tracking-tight mt-1">{activeStage.metric}</span>
                    <span className="text-[9px] font-mono text-brand-neon mt-1 leading-tight">{activeStage.metricLabel}</span>
                  </div>
                  
                  <div className="bg-black/40 border border-white/5 p-3.5 rounded-lg flex flex-col justify-between">
                    <span className="text-[9px] font-mono text-brand-text-muted uppercase tracking-wider">Надежность</span>
                    <span className="text-lg font-display font-bold text-white tracking-tight mt-1">99.85%</span>
                    <span className="text-[9px] font-mono text-blue-400 mt-1 flex items-center gap-1">
                      <ShieldCheck className="w-2.5 h-2.5" /> ISO 9001 Серт.
                    </span>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
