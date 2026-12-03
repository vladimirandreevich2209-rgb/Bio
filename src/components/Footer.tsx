/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, Globe, Shield, HelpCircle, FileText } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/5 py-16 relative" id="footer">
      {/* Subtle bottom glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[100px] bg-brand-neon/2 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/5">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-brand-neon/10 border border-brand-neon/30 flex items-center justify-center font-display font-extrabold text-brand-neon text-lg">
                BG
              </div>
              <span className="font-display font-bold text-white tracking-widest text-lg uppercase">Bio-Guard</span>
            </div>
            
            <p className="text-xs text-brand-text-muted font-sans leading-relaxed max-w-sm font-light">
              Биомиметические приборы защиты экосистем человека. Мы объединяем фундаментальную биологию, микросистемную технику и ИИ для создания безопасного и гармоничного будущего.
            </p>

            <div className="flex items-center space-x-3.5 pt-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-neon animate-pulse" />
              <span className="text-3xs font-mono text-brand-text-muted uppercase">Серверы Bio-Cloud: Статус ONLINE</span>
            </div>
          </div>

          {/* Column 2: Documents */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono text-white/50 uppercase tracking-widest">Документация</h4>
            <ul className="space-y-2.5 text-xs font-sans text-brand-text-muted">
              <li>
                <a href="#simulator" className="hover:text-brand-neon transition-colors flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5" /> Паспорт проекта V4.0
                </a>
              </li>
              <li>
                <a href="#simulator" className="hover:text-brand-neon transition-colors flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" /> Сертификаты НИИД
                </a>
              </li>
              <li>
                <a href="#preorder" className="hover:text-brand-neon transition-colors flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" /> Публичная оферта
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono text-white/50 uppercase tracking-widest">Связь с руководством</h4>
            <div className="space-y-3.5">
              <p className="text-xs text-brand-text-muted font-sans font-light">
                По вопросам дистрибьюторских соглашений, оптовых заказов и венчурных инвестиций пишите напрямую CEO:
              </p>
              
              <a 
                href="mailto:CEO@BioGuard.ai" 
                className="inline-flex items-center space-x-2.5 px-4 py-2.5 bg-brand-gray border border-white/5 hover:border-brand-neon/30 text-xs font-mono text-white hover:text-brand-neon rounded-lg transition-all"
                id="footer-email-link"
              >
                <Mail className="w-4 h-4 text-brand-neon" />
                <span>CEO@BioGuard.ai</span>
              </a>
            </div>
          </div>

        </div>

        {/* Legal copyrights */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-3xs font-mono text-brand-text-muted space-y-4 sm:space-y-0" id="footer-bottom">
          <div className="space-y-1 text-center sm:text-left">
            <span>&copy; {currentYear} ООО «БИО-ГВАРД». Все права защищены.</span>
            <p className="text-[10px] text-zinc-700 font-light font-sans mt-1">
              Разработано в рамках научно-исследовательских патентов Bio-Guard (Спящий Агент 4.0).
            </p>
          </div>
          
          <div className="flex space-x-6">
            <span className="hover:text-white transition-colors cursor-pointer">Политика конфиденциальности</span>
            <span className="hover:text-white transition-colors cursor-pointer">Правила пользования</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
