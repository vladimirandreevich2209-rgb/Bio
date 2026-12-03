/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Compass, Shield, Building2, Check, Star, Settings, Award } from 'lucide-react';
import { Audience } from '../types';
import CoverageMap from './CoverageMap';

export default function AudienceTabs() {
  const [activeTabId, setActiveTabId] = useState<string>('camping'); // Default focus on camping as requested

  const audiences: Audience[] = [
    {
      id: 'home',
      title: 'Для Дома и Семьи',
      subtitle: 'Абсолютная тишина и экологичный комфорт',
      badge: 'Премиум Уют',
      description: 'Безупречная интеграция в умный дом. Система работает бесшумно в ночном режиме, обеспечивая глубокий, здоровый сон без использования токсичных химикатов. Идеально подходит для спален, детских комнат и гостиных.',
      features: [
        'Безопасно для новорожденных младенцев',
        'Шелковисто-матовое покрытие корпуса',
        'Интеграция с Алисой и Apple HomeKit',
        'Гипоаллергенно (0% испарений)'
      ],
      specs: [
        { label: 'Радиус действия', value: 'До 50 метров' },
        { label: 'Шум турбины', value: '14 дБ (шелест травы)' },
        { label: 'Потребление', value: '4 Вт (класс A+++)' },
        { label: 'Установка', value: 'Настольная / Настенная' }
      ],
      imageDesc: 'Иллюстрация: Прибор Bio-Guard на прикроватной тумбочке излучает мягкие, теплые биомиметические волны, защищая детскую кроватку в уютном, стильном интерьере.',
      gradient: 'from-blue-500/10 via-brand-neon/5 to-transparent'
    },
    {
      id: 'camping',
      title: 'Кемпинг и Туризм',
      subtitle: 'Специализированная защита от клещей в полевых условиях',
      badge: 'Максимальная Защита',
      description: 'Защищенный по стандарту IP67 корпус для суровых условий дикой природы. Усиленный ИК-излучатель создает направленный тепловой шлейф, притягивающий и надежно блокирующий лесных клещей и мошек. Работает от встроенной батареи.',
      features: [
        'Активный барьер против таежных и лесных клещей',
        'Прочный противоударный корпус (Military Grade)',
        'Встроенный PowerBank на 20 000 мАч для зарядки гаджетов',
        'Эффективность подтверждена НИИ Дезинфектологии'
      ],
      specs: [
        { label: 'Защита от клещей', value: 'Калиброванный ИК-пеленг (99.4%)' },
        { label: 'Автономность', value: 'До 36 часов на одном заряде' },
        { label: 'Ударопрочность', value: 'Стандарт MIL-STD-810H' },
        { label: 'Пылевлагозащита', value: 'Класс IP67 (допустим дождь)' }
      ],
      imageDesc: 'Иллюстрация: Bio-Guard в лесу рядом с палаткой и костром. Направленный тепловой ИК-луч привлекает клещей с веток деревьев и сухой травы, уводя их от спящих людей.',
      gradient: 'from-brand-neon/15 via-zinc-900 to-transparent'
    },
    {
      id: 'horeca',
      title: 'HoReCa & Бизнес',
      subtitle: 'Безупречный сервис и комфорт ваших гостей',
      badge: 'Commercial Line',
      description: 'Идеальное решение для открытых террас ресторанов, веранд отелей и летних патио. Дизайнерский корпус из авиационного алюминия украшает интерьер, незаметно оберегая гостей от назойливых мошек, мух и москитов.',
      features: [
        'Радиус покрытия до 100 метров на открытом воздухе',
        'Презентабельный премиум-дизайн из анодированного металла',
        'Многоразовый накопитель промышленного масштаба',
        'Интеграция в общую сеть контроля ресторанной террасы'
      ],
      specs: [
        { label: 'Площадь покрытия', value: 'До 1000 м²' },
        { label: 'Материал корпуса', value: 'Авиационный алюминий' },
        { label: 'Объем ловушки', value: 'Промышленный (очистка раз в месяц)' },
        { label: 'Гарантия', value: '3 года корпоративного сервиса' }
      ],
      imageDesc: 'Иллюстрация: Роскошная летняя веранда ресторана пятизвездочного отеля. Подвесные модули Bio-Guard гармонично вписаны в освещение, обеспечивая абсолютный покой гостей у столиков.',
      gradient: 'from-purple-500/10 via-brand-neon/5 to-transparent'
    }
  ];

  const activeTab = audiences.find(a => a.id === activeTabId) || audiences[1];

  return (
    <section className="py-24 bg-brand-dark border-t border-white/5 relative" id="audiences">
      {/* Background neon orb */}
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-brand-neon/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-brand-neon uppercase tracking-widest">Целевые сферы</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2 uppercase">
            Индивидуальные решения <br />
            <span className="text-brand-neon glow-neon-text">для любой среды обитания</span>
          </h2>
          <p className="text-brand-text-muted mt-4 font-sans font-light">
            Каждая сфера имеет свои биологические вызовы. Архитектура Bio-Guard позволяет мгновенно переключать режимы и модули для превосходной защиты в любых сценариях.
          </p>
        </div>

        {/* Custom Tab Switcher */}
        <div className="flex justify-center mb-12" id="audience-tab-switcher">
          <div className="inline-flex bg-brand-card/80 border border-white/5 p-1.5 rounded-2xl backdrop-blur-md">
            
            {/* Tab 1: Home */}
            <button
              onClick={() => setActiveTabId('home')}
              className={`px-5 py-3 rounded-xl font-sans font-medium text-sm flex items-center space-x-2.5 transition-all cursor-pointer ${
                activeTabId === 'home' 
                  ? 'bg-brand-neon text-brand-dark shadow-md font-semibold' 
                  : 'text-gray-400 hover:text-white'
              }`}
              id="audience-btn-home"
            >
              <Home className="w-4 h-4" />
              <span>Дом и Семья</span>
            </button>

            {/* Tab 2: Camping */}
            <button
              onClick={() => setActiveTabId('camping')}
              className={`px-5 py-3 rounded-xl font-sans font-medium text-sm flex items-center space-x-2.5 transition-all cursor-pointer ${
                activeTabId === 'camping' 
                  ? 'bg-brand-neon text-brand-dark shadow-md font-semibold' 
                  : 'text-gray-400 hover:text-white'
              }`}
              id="audience-btn-camping"
            >
              <Compass className="w-4 h-4" />
              <span>Кемпинг и Лес</span>
            </button>

            {/* Tab 3: HoReCa */}
            <button
              onClick={() => setActiveTabId('horeca')}
              className={`px-5 py-3 rounded-xl font-sans font-medium text-sm flex items-center space-x-2.5 transition-all cursor-pointer ${
                activeTabId === 'horeca' 
                  ? 'bg-brand-neon text-brand-dark shadow-md font-semibold' 
                  : 'text-gray-400 hover:text-white'
              }`}
              id="audience-btn-horeca"
            >
              <Building2 className="w-4 h-4" />
              <span>Рестораны / HoReCa</span>
            </button>

          </div>
        </div>

        {/* Animated Audience Card */}
        <div className="relative" id="audience-active-view">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className={`glass-panel rounded-3xl border border-white/5 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 relative shadow-2xl bg-gradient-to-br ${activeTab.gradient}`}
              id={`audience-card-${activeTab.id}`}
            >
              {/* Content Side */}
              <div className="p-8 sm:p-12 lg:col-span-7 flex flex-col justify-between space-y-8">
                
                {/* Badge & Title */}
                <div className="space-y-4">
                  <span className="inline-block px-3 py-1 bg-brand-neon/10 border border-brand-neon/20 rounded-full text-brand-neon font-mono text-2xs uppercase tracking-wider font-semibold">
                    {activeTab.badge}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-white uppercase">{activeTab.title}</h3>
                  <p className="text-sm font-mono text-brand-neon font-medium">{activeTab.subtitle}</p>
                  <p className="text-sm sm:text-base text-brand-text-muted leading-relaxed font-sans font-light pt-2">
                    {activeTab.description}
                  </p>
                </div>

                {/* Features Checklist */}
                <div className="space-y-3" id="audience-features-list">
                  <h4 className="text-xs font-mono text-white/50 uppercase tracking-widest">Конструктивные особенности:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {activeTab.features.map((feature, i) => (
                      <div key={i} className="flex items-start space-x-2.5">
                        <div className="p-0.5 rounded bg-brand-neon/10 border border-brand-neon/30 mt-0.5 flex-shrink-0">
                          <Check className="w-3.5 h-3.5 text-brand-neon" />
                        </div>
                        <span className="text-xs sm:text-sm text-gray-300 font-sans leading-tight">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Device Tech Specifications Block */}
                <div className="pt-6 border-t border-white/5" id="audience-specifications-grid">
                  <h4 className="text-xs font-mono text-white/50 uppercase tracking-widest mb-4">Технические параметры блока:</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {activeTab.specs.map((spec, i) => (
                      <div key={i} className="space-y-1 bg-black/30 border border-white/5 p-3 rounded-xl">
                        <span className="text-[10px] font-mono text-brand-text-muted uppercase block">{spec.label}</span>
                        <span className="text-xs sm:text-sm font-display font-semibold text-white">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Graphic Side */}
              <div className="lg:col-span-5 relative bg-zinc-950 border-t lg:border-t-0 lg:border-l border-white/5 flex flex-col justify-between overflow-hidden min-h-[300px]">
                {/* Graphic background gradients */}
                <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
                
                {/* Visual simulator graphics representing the application */}
                <div className="absolute inset-0 flex items-center justify-center p-8 z-10">
                  <div className="w-full h-full border border-white/10 rounded-2xl bg-black/40 backdrop-blur-sm p-5 flex flex-col justify-between relative overflow-hidden">
                    
                    {/* Header bar */}
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <div className="flex items-center space-x-2">
                        <Settings className="w-3.5 h-3.5 text-brand-neon animate-spin" style={{ animationDuration: '6s' }} />
                        <span className="text-[10px] font-mono text-white">SYSTEM_PRESET_v4_0</span>
                      </div>
                      <span className="text-[9px] font-mono text-brand-neon font-medium">READY</span>
                    </div>

                    {/* Central graphic */}
                    <div className="flex-1 flex flex-col items-center justify-center space-y-4 py-4 relative">
                      {/* Radiating visual circles */}
                      <div className="absolute w-32 h-32 rounded-full border border-brand-neon/10 animate-ping" />
                      <div className="absolute w-48 h-48 rounded-full border border-brand-neon/5 animate-ping" style={{ animationDelay: '1.2s' }} />

                      {/* Displaying visual device */}
                      <div className="w-16 h-28 rounded-xl bg-gradient-to-b from-brand-gray to-zinc-950 border border-white/20 relative flex flex-col items-center justify-between p-2 shadow-2xl">
                        {/* Upper Grill */}
                        <div className="w-full h-8 bg-zinc-900 border border-black rounded-lg grid grid-cols-4 gap-0.5 p-0.5 overflow-hidden">
                          {[...Array(12)].map((_, idx) => (
                            <div key={idx} className="bg-black border-[0.5px] border-zinc-800 rounded-sm" />
                          ))}
                        </div>
                        {/* Center light core */}
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          activeTab.id === 'home' ? 'bg-blue-500/20' : activeTab.id === 'horeca' ? 'bg-purple-500/20' : 'bg-brand-neon/20'
                        }`}>
                          <div className={`w-4 h-4 rounded-full ${
                            activeTab.id === 'home' ? 'bg-blue-400 animate-pulse' : activeTab.id === 'horeca' ? 'bg-purple-400 animate-pulse' : 'bg-brand-neon animate-pulse'
                          }`} />
                        </div>
                        {/* Brand badge */}
                        <span className="text-[8px] font-mono text-white/40">BIO-G</span>
                      </div>

                      {/* Tick threat indicator for CAMPING */}
                      {activeTab.id === 'camping' && (
                        <div className="absolute bottom-2 left-2 bg-red-500/10 border border-red-500/30 px-2 py-1 rounded flex items-center space-x-1.5 animate-bounce">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                          <span className="text-[9px] font-mono text-red-400 uppercase font-medium">ЗАЩИТА ОТ КЛЕЩЕЙ: 100%</span>
                        </div>
                      )}
                    </div>

                    {/* Description Text overlay representing what we see */}
                    <div className="p-2 bg-black/60 rounded-lg border border-white/5">
                      <p className="text-[10px] text-gray-400 leading-tight italic font-sans font-light">
                        {activeTab.imageDesc}
                      </p>
                    </div>

                  </div>
                </div>

              </div>

            </motion.div>
          </AnimatePresence>
        </div>

        {/* Coverage map visualization displaying geographic efficacy */}
        <CoverageMap />

      </div>
    </section>
  );
}
