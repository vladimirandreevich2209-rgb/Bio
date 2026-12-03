/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, MapPin, AlertTriangle, ShieldCheck, Zap, Thermometer, Wind, Target } from 'lucide-react';

interface RegionData {
  id: string;
  name: string;
  climate: string;
  threatLevel: 'Высокий' | 'Экстремальный' | 'Умеренный' | 'Критический';
  threatColor: string;
  threatBg: string;
  mainPests: { name: string; info: string }[];
  efficiency: number;
  bestPreset: string;
  presetIcon: React.ReactNode;
  description: string;
  coverageRadius: string;
  points: string;
  labelCoord: { x: number; y: number };
}

export default function CoverageMap() {
  const [activeRegionId, setActiveRegionId] = useState<string>('siberia');

  const regions: RegionData[] = [
    {
      id: 'european',
      name: 'Европейская часть',
      climate: 'Умеренно-континентальный, теплое лето, высокая влажность у водоемов',
      threatLevel: 'Умеренный',
      threatColor: 'text-yellow-400 border-yellow-500/30',
      threatBg: 'bg-yellow-500/10',
      description: 'Характеризуется смешанным типом активности насекомых. Основной дискомфорт вызывают лесные комары, мокрецы и садовые клещи на дачных участках.',
      mainPests: [
        { name: 'Лесной комар (Aedes)', info: 'Активен с мая по сентябрь, переносчик дирофиляриоза' },
        { name: 'Садовый клещ', info: 'Концентрируется в высокой траве и на кустарниках' },
        { name: 'Мокрецы', info: 'Мелкие кровососущие, проникают сквозь обычные москитные сетки' }
      ],
      efficiency: 99.1,
      bestPreset: 'Акустический барьер + Термо-приманка',
      presetIcon: <Wind className="w-4 h-4 text-brand-neon" />,
      coverageRadius: 'До 1000 м²',
      points: '50,150 150,110 220,130 260,200 240,280 120,320 60,250',
      labelCoord: { x: 130, y: 190 }
    },
    {
      id: 'south',
      name: 'Южный регион & Степь',
      climate: 'Субтропический / Степной, экстремально высокие летние температуры',
      threatLevel: 'Высокий',
      threatColor: 'text-orange-400 border-orange-500/30',
      threatBg: 'bg-orange-500/10',
      description: 'Длительный теплый сезон провоцирует размножение агрессивных видов москитов и песчаных мух. Требуется непрерывная защита в вечернее и ночное время.',
      mainPests: [
        { name: 'Малярийный комар (Anopheles)', info: 'Встречается у стоячих водоемов, активен в сумерках' },
        { name: 'Песчаные мухи', info: 'Переносчики лейшманиоза, болезненные укусы' },
        { name: 'Степной клещ', info: 'Опасен в весенний период на открытых пастбищах' }
      ],
      efficiency: 98.7,
      bestPreset: 'Углекислый газ CO₂ + Температурный след 36.6°C',
      presetIcon: <Thermometer className="w-4 h-4 text-orange-400" />,
      coverageRadius: 'До 800 м²',
      points: '120,320 240,280 300,290 280,360 180,380 110,360',
      labelCoord: { x: 190, y: 330 }
    },
    {
      id: 'siberia',
      name: 'Сибирь & Таежная зона',
      climate: 'Резко-континентальный, густые леса, обилие болот и затененных мест',
      threatLevel: 'Критический',
      threatColor: 'text-red-500 border-red-500/30',
      threatBg: 'bg-red-500/10',
      description: 'Зона экстремального распространения таежных клещей и гнуса. Требует максимальной мощности ультразвукового отпугивания и ИК-ловушек для клещей.',
      mainPests: [
        { name: 'Таежный клещ (Ixodes)', info: 'Переносчик энцефалита и боррелиоза, реагирует на ИК-излучение' },
        { name: 'Сибирский гнус', info: 'Огромные популяции мошек, нападают плотным роем' },
        { name: 'Слепни и дождевики', info: 'Крупные кровососущие, активные в жаркие солнечные дни' }
      ],
      efficiency: 99.4,
      bestPreset: 'Калиброванный ИК-пеленг + Биомиметические сигналы',
      presetIcon: <Target className="w-4 h-4 text-red-400" />,
      coverageRadius: 'До 1200 м²',
      points: '220,130 420,100 480,180 520,280 380,320 260,200',
      labelCoord: { x: 350, y: 200 }
    },
    {
      id: 'tundra',
      name: 'Арктика & Тундра',
      climate: 'Субарктический, короткое влажное лето, вечная мерзлота',
      threatLevel: 'Экстремальный',
      threatColor: 'text-purple-400 border-purple-500/30',
      threatBg: 'bg-purple-500/10',
      description: 'Полярный день и обилие талой воды приводят к мгновенному взрыву популяции тундровых комаров. Bio-Guard адаптирует частоту для плотных роев.',
      mainPests: [
        { name: 'Тундровый комар', info: 'Невосприимчив к большинству химических репеллентов' },
        { name: 'Полярная мошка', info: 'Чрезвычайно назойлива, забивается под одежду' },
        { name: 'Мокрецы Севера', info: 'Активны круглосуточно в условиях полярного дня' }
      ],
      efficiency: 99.5,
      bestPreset: 'Сверхвысокочастотные волны + Двойное всасывание',
      presetIcon: <Zap className="w-4 h-4 text-purple-400" />,
      coverageRadius: 'До 1500 м²',
      points: '150,110 400,80 620,70 650,110 480,180 220,130',
      labelCoord: { x: 380, y: 110 }
    },
    {
      id: 'fareast',
      name: 'Дальний Восток',
      climate: 'Муссонный, высокая влажность воздуха, частые туманы и дожди',
      threatLevel: 'Высокий',
      threatColor: 'text-orange-400 border-orange-500/30',
      threatBg: 'bg-orange-500/10',
      description: 'Уникальная фауна широколиственных лесов с высокой популяцией дальневосточных видов москитов и лесных клещей. Необходима защита стандарта IP67.',
      mainPests: [
        { name: 'Дальневосточный комар', info: 'Крупный, устойчив к ветру и осадкам' },
        { name: 'Клещ Павловского', info: 'Активный переносчик вирусных инфекций в Приморье' },
        { name: 'Черная мошка', info: 'Вызывает аллергические реакции (сильный отек кожи)' }
      ],
      efficiency: 99.2,
      bestPreset: 'Био-мимикрия ветра + ИК термо-шлейф',
      presetIcon: <Wind className="w-4 h-4 text-blue-400" />,
      coverageRadius: 'До 1100 м²',
      points: '480,180 650,110 750,160 760,260 630,350 520,280',
      labelCoord: { x: 620, y: 220 }
    }
  ];

  const activeRegion = regions.find((r) => r.id === activeRegionId) || regions[2];

  return (
    <div className="mt-20 border-t border-white/5 pt-16" id="coverage-map-section">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-xs font-mono text-brand-neon uppercase tracking-widest">Ареал применения</span>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mt-2 uppercase">
          География защиты <span className="text-brand-neon glow-neon-text">Bio-Guard</span>
        </h3>
        <p className="text-brand-text-muted mt-3 font-sans font-light text-sm sm:text-base">
          Интерактивная карта эффективности биомиметического барьера по климатическим и биологическим зонам. Наведите на регион для просмотра аналитики угроз.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* SVG Map (Interactive) */}
        <div className="lg:col-span-7 bg-black/40 border border-white/5 rounded-3xl p-4 sm:p-6 flex flex-col justify-between relative overflow-hidden min-h-[380px] sm:min-h-[440px]" id="coverage-map-canvas-card">
          {/* Cybernetic grid lines */}
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
          
          {/* Legend HUD in top left */}
          <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl text-[9px] font-mono text-gray-400 uppercase tracking-wider z-10 space-y-1">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-neon animate-pulse" />
              <span>Модуль: Географический Анализатор</span>
            </div>
            <div>Статус сети: Активен</div>
          </div>

          <div className="flex-1 w-full flex items-center justify-center relative mt-6">
            <svg 
              viewBox="0 0 800 400" 
              className="w-full h-full max-h-[380px] select-none"
              id="coverage-svg-map"
            >
              <defs>
                {/* Radial gradients for hover states */}
                <radialGradient id="neonGlowGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#deff9a" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#deff9a" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="redGlowGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="purpleGlowGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#a855f7" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Grid backdrop helper */}
              <g stroke="rgba(255, 255, 255, 0.03)" strokeWidth="0.5">
                {[50, 100, 150, 200, 250, 300, 350].map((y) => (
                  <line key={`h-${y}`} x1="0" y1={y} x2="800" y2={y} />
                ))}
                {[100, 200, 300, 400, 500, 600, 700].map((x) => (
                  <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="400" />
                ))}
              </g>

              {/* Geographical Regions as interactive polygons */}
              {regions.map((region) => {
                const isActive = activeRegionId === region.id;
                
                // Color configuration
                let strokeColor = 'rgba(255, 255, 255, 0.12)';
                let fillColor = 'rgba(255, 255, 255, 0.015)';
                
                if (isActive) {
                  if (region.id === 'siberia') {
                    strokeColor = '#ef4444';
                    fillColor = 'rgba(239, 68, 68, 0.08)';
                  } else if (region.id === 'tundra') {
                    strokeColor = '#a855f7';
                    fillColor = 'rgba(168, 85, 247, 0.08)';
                  } else if (region.id === 'european') {
                    strokeColor = '#deff9a';
                    fillColor = 'rgba(222, 255, 154, 0.08)';
                  } else {
                    strokeColor = '#f97316';
                    fillColor = 'rgba(249, 115, 22, 0.08)';
                  }
                }

                return (
                  <g 
                    key={region.id}
                    className="cursor-pointer transition-all duration-300"
                    onMouseEnter={() => setActiveRegionId(region.id)}
                  >
                    {/* Pulsing visual glow background behind active region */}
                    {isActive && (
                      <circle 
                        cx={region.labelCoord.x} 
                        cy={region.labelCoord.y} 
                        r="120" 
                        fill={`url(#${
                          region.id === 'siberia' ? 'redGlowGrad' : 
                          region.id === 'tundra' ? 'purpleGlowGrad' : 'neonGlowGrad'
                        })`}
                        pointerEvents="none"
                      />
                    )}

                    {/* Region Shape Polygon */}
                    <polygon
                      points={region.points}
                      fill={fillColor}
                      stroke={strokeColor}
                      strokeWidth={isActive ? 2 : 1.2}
                      className="transition-colors duration-500 ease-out"
                    />

                    {/* Region Pin Marker */}
                    <g transform={`translate(${region.labelCoord.x}, ${region.labelCoord.y})`}>
                      {isActive ? (
                        <>
                          <circle r="9" className="fill-brand-dark stroke-brand-neon" strokeWidth="1.5" />
                          <circle r="4" className="fill-brand-neon animate-pulse" />
                        </>
                      ) : (
                        <>
                          <circle r="6" className="fill-zinc-900 stroke-white/20" strokeWidth="1" />
                          <circle r="2" className="fill-white/40" />
                        </>
                      )}
                    </g>

                    {/* Text Label */}
                    <text
                      x={region.labelCoord.x}
                      y={region.labelCoord.y - 12}
                      textAnchor="middle"
                      className={`font-sans text-[10px] sm:text-[11px] font-medium tracking-wide uppercase pointer-events-none transition-colors duration-300 ${
                        isActive ? 'fill-white font-bold drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]' : 'fill-gray-400 opacity-75'
                      }`}
                    >
                      {region.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="text-[10px] font-mono text-gray-400 border-t border-white/5 pt-3 flex justify-between items-center px-2">
            <span>Проекция: Ламберта-Красовского</span>
            <span>Интерактивное наведение включено</span>
          </div>
        </div>

        {/* Info HUD Side (Dynamic stats based on hover) */}
        <div className="lg:col-span-5 flex" id="coverage-info-hud">
          <div className="w-full glass-panel border border-white/5 rounded-3xl p-6 flex flex-col justify-between space-y-6 relative overflow-hidden bg-gradient-to-b from-white/[0.02] to-transparent">
            
            {/* Top Region Title Section */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-brand-neon uppercase tracking-widest flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-brand-neon" /> Региональная аналитика
                </span>
                
                <span className={`px-2.5 py-0.5 border rounded-full text-[9px] font-mono uppercase tracking-wider font-semibold ${activeRegion.threatColor} ${activeRegion.threatBg}`}>
                  Угроза: {activeRegion.threatLevel}
                </span>
              </div>
              
              <h4 className="text-2xl font-display font-bold text-white uppercase tracking-tight">
                {activeRegion.name}
              </h4>
              
              <p className="text-xs text-gray-400 font-sans leading-relaxed">
                {activeRegion.description}
              </p>
            </div>

            {/* Circular Protection Efficiency Meter & Core Stats */}
            <div className="grid grid-cols-12 gap-4 items-center bg-black/30 border border-white/5 rounded-2xl p-4">
              <div className="col-span-5 flex flex-col items-center justify-center border-r border-white/5 py-1">
                <div className="relative w-20 h-20 flex items-center justify-center">
                  {/* SVG radial tracking */}
                  <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                    <circle 
                      cx="40" 
                      cy="40" 
                      r="34" 
                      className="stroke-white/5" 
                      strokeWidth="5" 
                      fill="none" 
                    />
                    <motion.circle 
                      cx="40" 
                      cy="40" 
                      r="34" 
                      className="stroke-brand-neon" 
                      strokeWidth="5" 
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 34}`}
                      initial={{ strokeDashoffset: 2 * Math.PI * 34 }}
                      animate={{ strokeDashoffset: 2 * Math.PI * 34 * (1 - activeRegion.efficiency / 100) }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="text-center">
                    <span className="text-sm font-display font-black text-white">{activeRegion.efficiency}%</span>
                    <span className="text-[7px] font-mono text-brand-neon block uppercase font-bold">Эффект</span>
                  </div>
                </div>
              </div>

              <div className="col-span-7 pl-2 space-y-2">
                <div className="space-y-0.5">
                  <span className="text-[8px] font-mono text-gray-500 uppercase block">Рекомендуемый пресет</span>
                  <div className="flex items-center gap-1.5">
                    {activeRegion.presetIcon}
                    <span className="text-[11px] font-sans font-semibold text-white leading-tight">
                      {activeRegion.bestPreset}
                    </span>
                  </div>
                </div>

                <div className="space-y-0.5">
                  <span className="text-[8px] font-mono text-gray-500 uppercase block">Радиус защиты</span>
                  <span className="text-[11px] font-sans font-bold text-brand-neon">
                    {activeRegion.coverageRadius}
                  </span>
                </div>
              </div>
            </div>

            {/* Target Pest Species Checklist */}
            <div className="space-y-3 flex-1">
              <h5 className="text-[10px] font-mono text-white/50 uppercase tracking-widest flex items-center gap-1.5 border-b border-white/5 pb-2">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-neon" /> Заблокированные угрозы по пресету:
              </h5>
              
              <div className="space-y-2.5 max-h-[160px] overflow-y-auto pr-1">
                {activeRegion.mainPests.map((pest, idx) => (
                  <div key={idx} className="bg-white/[0.015] hover:bg-white/[0.03] border border-white/5 p-2 rounded-xl flex items-start space-x-2.5 transition-colors">
                    <div className="mt-1 w-1.5 h-1.5 rounded-full bg-brand-neon/70 shadow-[0_0_4px_#deff9a] flex-shrink-0" />
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-sans font-semibold text-gray-200 block leading-none">
                        {pest.name}
                      </span>
                      <span className="text-[9px] font-sans text-gray-500 block leading-tight">
                        {pest.info}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Micro details footer */}
            <div className="text-[9px] font-mono text-gray-600 flex items-center justify-between border-t border-white/5 pt-3">
              <span>Bio-Guard Adaptive V4.0</span>
              <span>100% Биобезопасно</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
