/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Skull, Volume2, ShieldAlert, Sparkles, X, Check, Droplets } from 'lucide-react';

export default function PainPoints() {
  const pains = [
    {
      id: 'chemistry',
      icon: <Droplets className="w-8 h-8 text-red-400" />,
      title: 'Токсичная Химия',
      subtitle: 'Аэрозоли, спирали, фумигаторы',
      problem: 'Выделяют праллетрин и ДЭТА. Провоцируют сильные аллергические реакции у детей, вредят домашним животным и отравляют воздух.',
      fact: '94% средств содержат канцерогены',
      guardSolution: 'Bio-Guard заменяет химикаты экологической биомиметической симуляцией физических факторов.',
      borderColor: 'group-hover:border-red-500/30'
    },
    {
      id: 'crackle',
      icon: <Volume2 className="w-8 h-8 text-yellow-400" />,
      title: 'Шумный Треск и Запах',
      subtitle: 'Электрошоковые синие лампы',
      problem: 'Раздражающий треск высоковольтных разрядов посреди ночи. Запах гари, эстетическая неприглядность и разброс останков насекомых в радиусе 1.5м.',
      fact: 'Громкость разряда достигает 65 дБ',
      guardSolution: 'Турбина Bio-Guard работает на уровне шепота (менее 18 дБ), бесшумно втягивая насекомых.',
      borderColor: 'group-hover:border-yellow-500/30'
    },
    {
      id: 'ticks',
      icon: <Skull className="w-8 h-8 text-red-500 animate-pulse" />,
      title: 'Смертоносные Клещи',
      subtitle: 'Невидимые лесные убийцы',
      problem: 'Традиционные ловушки не защищают от клещей. Укусы клеща вызывают боррелиоз (болезнь Лайма) и энцефалит, угрожая жизни близких.',
      fact: 'До 15% клещей заражены инфекциями',
      guardSolution: 'Специальный ИК-модуль имитирует тепловую сигнатуру жертвы, отвлекая клещей в ловушку.',
      borderColor: 'group-hover:border-red-500/50'
    }
  ];

  return (
    <section className="py-24 bg-brand-dark relative" id="pain-points">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-red-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-brand-neon uppercase tracking-widest">Проблема рынка</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2 uppercase">
            Почему старые методы защиты <br className="hidden sm:block" />
            <span className="text-red-400">медленно убивают вас?</span>
          </h2>
          <p className="text-brand-text-muted mt-4 font-sans font-light">
            Традиционные репелленты и инсектициды не изменились за последние 40 лет. Они токсичны, неэффективны и бессильны перед новыми биологическими угрозами.
          </p>
        </div>

        {/* Dynamic Pain Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pains.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="group relative rounded-2xl glass-panel p-8 transition-all duration-300 hover:bg-white/10 cursor-default flex flex-col justify-between"
              id={`pain-card-${item.id}`}
            >
              {/* Inner glow backdrop */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-transparent to-white/[0.02] pointer-events-none" />
              
              <div className="space-y-6">
                {/* Header info */}
                <div className="flex justify-between items-start">
                  <div className="p-3 rounded-xl bg-brand-gray/80 border border-white/5 transition-all group-hover:border-white/15">
                    {item.icon}
                  </div>
                  <span className="px-2.5 py-1 rounded bg-red-500/10 border border-red-500/20 text-red-400 font-mono text-3xs uppercase tracking-wider">
                    Опасно
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-display font-semibold text-white tracking-tight">{item.title}</h3>
                  <p className="text-xs font-mono text-brand-text-muted">{item.subtitle}</p>
                </div>

                <p className="text-sm text-brand-text-muted font-sans leading-relaxed">
                  {item.problem}
                </p>

                {/* Statistic badge */}
                <div className="py-2 px-3.5 bg-red-500/5 rounded-lg border border-red-500/10 flex items-center space-x-2.5">
                  <ShieldAlert className="w-4 h-4 text-red-400 flex-shrink-0" />
                  <span className="text-xs font-mono font-medium text-red-300">{item.fact}</span>
                </div>
              </div>

              {/* Bio-Guard Comparison Solution */}
              <div className="mt-8 pt-6 border-t border-white/5 space-y-3">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-brand-neon animate-pulse" />
                  <span className="text-xs font-mono font-semibold text-brand-neon uppercase tracking-wider">Решение Bio-Guard:</span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed font-sans">
                  {item.guardSolution}
                </p>
              </div>

              {/* Decorative side accent border glowing on hover */}
              <div className="absolute left-0 top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-red-500/0 to-transparent group-hover:from-red-500/50 group-hover:via-brand-neon/60 group-hover:to-red-500/50 transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Summary side-by-side table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass-panel rounded-2xl border border-white/5 overflow-hidden"
          id="pain-comparison-table"
        >
          <div className="p-6 sm:p-8 border-b border-white/5 bg-brand-gray/30">
            <h3 className="text-lg font-display font-semibold text-white uppercase tracking-wider">Сравнительный экспресс-анализ</h3>
            <p className="text-xs text-brand-text-muted">Инженерное сопоставление ключевых метрик защиты</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/5 bg-brand-gray/10 text-brand-text-muted font-mono text-xs">
                  <th className="p-4 pl-6 sm:pl-8">Критерий оценки</th>
                  <th className="p-4">Химические репелленты</th>
                  <th className="p-4">Световые шокеры</th>
                  <th className="p-4 text-brand-neon bg-brand-neon/5">Щит Bio-Guard V4</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans">
                <tr>
                  <td className="p-4 pl-6 sm:pl-8 font-medium text-white">Влияние на здоровье</td>
                  <td className="p-4 text-red-400">
                    <span className="inline-flex items-center gap-1"><X className="w-4 h-4" /> Токсично, аллергенно</span>
                  </td>
                  <td className="p-4 text-yellow-400">
                    <span className="inline-flex items-center gap-1"><X className="w-4 h-4" /> Запах гари и газов</span>
                  </td>
                  <td className="p-4 text-brand-neon bg-brand-neon/5 font-medium">
                    <span className="inline-flex items-center gap-1"><Check className="w-4 h-4" /> 100% Биобезопасно</span>
                  </td>
                </tr>
                <tr>
                  <td className="p-4 pl-6 sm:pl-8 font-medium text-white">Эффективность по клещам</td>
                  <td className="p-4 text-red-400">
                    <span className="inline-flex items-center gap-1"><X className="w-4 h-4" /> Только при прямом нанесении</span>
                  </td>
                  <td className="p-4 text-red-400">
                    <span className="inline-flex items-center gap-1"><X className="w-4 h-4" /> Полный ноль (не летят на свет)</span>
                  </td>
                  <td className="p-4 text-brand-neon bg-brand-neon/5 font-medium">
                    <span className="inline-flex items-center gap-1"><Check className="w-4 h-4" /> ИК-приманка (99.4%)</span>
                  </td>
                </tr>
                <tr>
                  <td className="p-4 pl-6 sm:pl-8 font-medium text-white">Уровень шума</td>
                  <td className="p-4 text-gray-400">Бесшумно</td>
                  <td className="p-4 text-red-400">
                    <span className="inline-flex items-center gap-1"><X className="w-4 h-4" /> Шум разрядов до 65 дБ</span>
                  </td>
                  <td className="p-4 text-brand-neon bg-brand-neon/5 font-medium">
                    <span className="inline-flex items-center gap-1"><Check className="w-4 h-4" /> Шепот турбины (&lt;18 дБ)</span>
                  </td>
                </tr>
                <tr>
                  <td className="p-4 pl-6 sm:pl-8 font-medium text-white">Срок службы</td>
                  <td className="p-4 text-yellow-400">Расходный (до 30 дней)</td>
                  <td className="p-4 text-gray-400">Сезонный (лампа перегорает)</td>
                  <td className="p-4 text-brand-neon bg-brand-neon/5 font-medium">
                    <span className="inline-flex items-center gap-1"><Check className="w-4 h-4" /> До 5 лет (вечная турбина)</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
