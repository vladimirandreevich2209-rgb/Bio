/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, Sparkles, ShieldCheck, Zap, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const dict = {
  ru: {
    tag: 'Ответы экспертов',
    title: (
      <>
        Часто задаваемые <span className="text-brand-neon glow-neon-text">вопросы</span>
      </>
    ),
    subtitle: 'Подробная техническая информация о работе защитного барьера Bio-Guard, условиях предзаказа и правилах безопасности.',
    safeBadge: '100% Безопасно',
    effBadge: 'КПД 99.4%',
    calloutTitle: 'Остались дополнительные вопросы?',
    calloutSub: 'Наша инженерная команда готова проконсультировать вас в любое время.',
    calloutBtn: 'Написать инженерам',
    faqs: [
      {
        category: 'ТЕХНОЛОГИЯ',
        question: 'Как именно Bio-Guard имитирует биологические сигналы человека?',
        answer: 'Прибор использует комплексную тройную мимикрию. Встроенный акустический генератор воспроизводит ультразвуковой шепот крыльев стрекоз и брачные сигналы летучих мышей, вынуждая кровососущих спасаться бегством. Одновременно нагревательный контур создает инфракрасный тепловой след 36.6°C, а мембранный испаритель дозированно выделяет микродозы углекислого газа, имитируя дыхание теплокровного существа для перенаправления клещей во встроенный вакуумный резервуар.'
      },
      {
        category: 'БЕЗОПАСНОСТЬ',
        question: 'Абсолютно ли безопасен Bio-Guard для домашних животных и детей?',
        answer: 'Да, на 100%. В отличие от химических репеллентов, фумигаторов или газовых пушек, Bio-Guard работает без использования токсичных пиретроидов, ядовитых аэрозолей и продуктов горения. Используемые звуковые частоты (от 22 до 48 кГц) находятся далеко за пределами слышимости собак, кошек и других домашних питомцев. Устройство сертифицировано по международным стандартам биобезопасности.'
      },
      {
        category: 'ПЛОЩАДЬ РАБОТЫ',
        question: 'Каков реальный радиус действия защитного купола?',
        answer: 'Радиус покрытия зависит от ландшафта и выбранного режима. В режиме "Кемпинг" на открытой местности защитный купол покрывает площадь до 1500 м² (при отсутствии сильного бокового ветра). В лесной или болотистой местности с густой растительностью эффективный радиус составляет до 800-1000 м². Для максимальной защиты рекомендуется устанавливать прибор на высоте 1-1.5 метра.'
      },
      {
        category: 'РАСХОДНИКИ',
        question: 'Нуждаются ли модули прибора в регулярной замене или расходных материалах?',
        answer: 'Нет. В отличие от традиционных ловушек, требующих постоянной покупки баллонов с CO₂ и аттрактантов, Bio-Guard оснащен замкнутой системой регенерации. Коаксиальный модуль забирает микродозы углекислоты прямо из окружающего воздуха, а лопасти турбины изготовлены из авиационного композита со сроком службы до 5 лет без необходимости смазки или обслуживания.'
      },
      {
        category: 'ЭНЕРГОПОТРЕБЛЕНИЕ',
        question: 'Каково время автономной работы прибора от встроенного аккумулятора?',
        answer: 'Bio-Guard оснащен литий-железо-фосфатным (LiFePO4) аккумулятором емкостью 15 000 мАч. В стандартном режиме "Акустического барьера" прибор работает до 48 часов на одном заряде. При активации всех систем мимикрии (подогрев, испарение, турбина) автономность составляет до 16-18 часов. Поддерживается зарядка через USB-C, а также питание от комплектной гибкой солнечной панели.'
      },
      {
        category: 'ПРЕДЗАКАЗ',
        question: 'Каковы условия доставки и гарантии для участников предзаказа?',
        answer: 'Участники текущей волны предзаказа получают приоритетную скидку 40% и расширенную 2-летнюю гарантию от производителя. Первая серийная партия устройств Bio-Guard V4.0 будет отгружена осенью 2026 года. Доставка осуществляется курьерскими службами по всему миру с возможностью полного отслеживания посылки.'
      }
    ]
  },
  en: {
    tag: 'Expert answers',
    title: (
      <>
        Frequently Asked <span className="text-brand-neon glow-neon-text">Questions</span>
      </>
    ),
    subtitle: 'Detailed technical specifications on the Bio-Guard protective shield, early pre-order rules, and complete safety standards.',
    safeBadge: '100% Safe',
    effBadge: '99.4% Efficiency',
    calloutTitle: 'Have additional questions?',
    calloutSub: 'Our engineering team is ready to consult you at any time.',
    calloutBtn: 'Email Engineers',
    faqs: [
      {
        category: 'TECHNOLOGY',
        question: 'How does Bio-Guard mimic human biological signals?',
        answer: 'The device utilizes advanced triple biomimicry. The built-in acoustic generator reproduces the ultrasonic wing-flutters of dragonflies and bat mating signals, scaring biting pests away. Concurrently, a heating circuit creates a 36.6°C thermal decoy signature, and a membrane vaporizer emits metered trace amounts of carbon dioxide, perfectly simulating warm-blooded breathing to direct ticks into the vacuum collection reservoir.'
      },
      {
        category: 'SAFETY',
        question: 'Is Bio-Guard fully safe for pets and children?',
        answer: 'Yes, 100%. Unlike chemical repellents, vaporizers, or propane guns, Bio-Guard works without toxic pyrethrins, noxious aerosols, or combustion. The target ultrasonic frequencies (22 to 48 kHz) reside far beyond the auditory perception of dogs, cats, and other domestic pets. The device is fully certified under global biosafety standards.'
      },
      {
        category: 'COVERAGE',
        question: 'What is the real protection dome coverage radius?',
        answer: 'The effective area depends on the terrain and selected biosync preset. In "Camping" mode in an open space, the safety dome protects up to 1,500 m² (under moderate wind). In forests or swamps with thick flora, the effective radius is up to 800-1,000 m². For absolute efficacy, we recommend positioning the device 1-1.5 meters above ground level.'
      },
      {
        category: 'CONSUMABLES',
        question: 'Do any built-in components require regular replacement or maintenance?',
        answer: 'No. Unlike traditional traps requiring continuous CO₂ cylinders and artificial attractants, Bio-Guard features a closed-loop recycling module. The coaxial capture system extracts trace CO₂ directly from ambient air, and the turbine blades are made of aeronautical composite with a rated lifespan of up to 5 years without oiling or service.'
      },
      {
        category: 'BATTERY & POWER',
        question: 'What is the battery life from the integrated accumulator?',
        answer: 'Bio-Guard comes with a 15,000 mAh Lithium Iron Phosphate (LiFePO4) accumulator. In basic "Acoustic Barrier" mode, it lasts up to 48 hours. With all biomimetic systems enabled (decoy thermal, CO₂ vaporizer, turbine), runtime is 16-18 hours. It supports USB-C charging and includes a flexible portable solar panel.'
      },
      {
        category: 'PRE-ORDER',
        question: 'What are the delivery terms and warranty guidelines for early backers?',
        answer: 'Supporters in this pre-order round receive an immediate 40% discount and a comprehensive 2-year warranty. The first factory release of Bio-Guard V4.0 will ship in Autumn 2026. Deliveries are dispatched worldwide via courier express with complete shipping telemetry.'
      }
    ]
  }
};

export default function FAQSection() {
  const { language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const t = dict[language];
  const faqs = t.faqs;

  return (
    <section className="py-24 bg-brand-dark relative overflow-hidden" id="faq">
      {/* Dynamic ambient lights inside section */}
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-brand-neon/5 blur-[90px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 translate-y-1/2 w-[250px] h-[250px] rounded-full bg-blue-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header section with technical styling */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/5">
            <Sparkles className="w-3.5 h-3.5 text-brand-neon" />
            <span className="text-[10px] font-mono text-brand-neon uppercase tracking-widest">{t.tag}</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white uppercase tracking-tight">
            {t.title}
          </h2>
          
          <p className="text-sm font-sans font-light text-brand-text-muted max-w-xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Premium Accordion List */}
        <div className="space-y-4" id="faq-accordion-list">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            
            return (
              <div 
                key={index}
                className="glass-panel border border-white/5 rounded-2xl overflow-hidden transition-all duration-300 bg-gradient-to-r from-white/[0.015] to-transparent hover:border-white/10"
              >
                {/* Trigger Button */}
                <button
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-brand-neon/50"
                  aria-expanded={isOpen}
                  id={`faq-btn-${index}`}
                >
                  <div className="space-y-1.5 flex-1 pr-2">
                    <span className="text-[9px] font-mono text-brand-neon uppercase tracking-wider block font-bold">
                      {faq.category}
                    </span>
                    <h3 className={`font-display text-sm sm:text-base font-bold transition-colors duration-300 ${
                      isOpen ? 'text-brand-neon' : 'text-white'
                    }`}>
                      {faq.question}
                    </h3>
                  </div>
                  
                  {/* Rotating Arrow Indicator */}
                  <div className={`w-8 h-8 rounded-full border border-white/5 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                    isOpen ? 'bg-brand-neon text-brand-dark border-brand-neon/30 rotate-180' : 'bg-white/[0.02] text-gray-400'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Animated Collapsible Answer panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-5 pb-6 sm:px-6 sm:pb-7 pt-1 border-t border-white/5 bg-black/20 text-xs sm:text-sm text-gray-300 font-sans leading-relaxed space-y-4">
                        <p>{faq.answer}</p>
                        
                        {/* Micro Technical Seal Badge */}
                        <div className="flex items-center gap-4 text-3xs font-mono text-gray-500 pt-3 border-t border-white/5">
                          <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-brand-neon" /> {t.safeBadge}</span>
                          <span className="flex items-center gap-1"><Zap className="w-3.5 h-3.5 text-brand-neon" /> {t.effBadge}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>

        {/* Dynamic FAQ Help callout box */}
        <div className="mt-12 p-6 rounded-2xl border border-white/5 bg-gradient-to-r from-white/[0.01] to-transparent flex flex-col sm:flex-row items-center justify-between gap-6" id="faq-callout-box">
          <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
            <div className="w-12 h-12 rounded-full bg-[#deff9a]/10 border border-[#deff9a]/20 flex items-center justify-center flex-shrink-0">
              <Info className="w-5 h-5 text-brand-neon" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-display font-bold text-white uppercase">{t.calloutTitle}</h4>
              <p className="text-xs text-gray-400 font-sans">{t.calloutSub}</p>
            </div>
          </div>
          
          <a 
            href="mailto:support@bioguard.ai" 
            className="px-5 py-2.5 bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 rounded-xl text-xs font-mono text-white tracking-wider transition-all uppercase hover:border-brand-neon/30 flex items-center gap-2"
          >
            {t.calloutBtn}
          </a>
        </div>

      </div>
    </section>
  );
}
