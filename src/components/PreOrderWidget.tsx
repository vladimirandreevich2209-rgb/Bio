/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Check, RefreshCw, Smartphone, Mail, User, ShieldCheck, Ticket, Gift, CreditCard } from 'lucide-react';
import { PreOrderForm } from '../types';

export default function PreOrderWidget() {
  const [color, setColor] = useState<'black' | 'neon' | 'silver'>('neon');
  const [form, setForm] = useState<PreOrderForm>({
    name: '',
    email: '',
    phone: '',
    color: 'neon',
    agreeToTerms: true,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof PreOrderForm, string>>>({});
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [orderNumber, setOrderNumber] = useState<string>('');

  // Validate fields
  const validate = (): boolean => {
    const tempErrors: Partial<Record<keyof PreOrderForm, string>> = {};
    if (!form.name.trim()) {
      tempErrors.name = 'Пожалуйста, введите ваше имя';
    } else if (form.name.trim().length < 2) {
      tempErrors.name = 'Имя должно содержать минимум 2 символа';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      tempErrors.email = 'Пожалуйста, введите ваш email';
    } else if (!emailRegex.test(form.email)) {
      tempErrors.email = 'Некорректный формат email адреса';
    }

    const phoneRegex = /^(\+7|8)?\s?\(?\d{3}\)?\s?\d{3}-?\d{2}-?\d{2}$/;
    // General Russian phone format checking or just basic digit counting
    const cleanPhone = form.phone.replace(/\D/g, '');
    if (!form.phone.trim()) {
      tempErrors.phone = 'Пожалуйста, введите ваш номер телефона';
    } else if (cleanPhone.length < 10) {
      tempErrors.phone = 'Телефон должен состоять минимум из 10 цифр';
    }

    if (!form.agreeToTerms) {
      tempErrors.agreeToTerms = 'Необходимо согласиться с политикой конфиденциальности';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Reset specific error
    if (errors[name as keyof PreOrderForm]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    // Simulate API registration delay
    setTimeout(() => {
      const generatedNum = `BG-${color.toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderNumber(generatedNum);
      setSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const getColorLabel = () => {
    switch (color) {
      case 'black': return 'Carbon Black (Матовый Уголь)';
      case 'silver': return 'Titanium Silver (Жидкий Хром)';
      case 'neon':
      default:
        return 'Bio Neon (Лимитированный Неон)';
    }
  };

  const getColorHex = () => {
    switch (color) {
      case 'black': return '#18181b';
      case 'silver': return '#94a3b8';
      case 'neon':
      default:
        return '#deff9a';
    }
  };

  // Real-time calculation of form completeness
  const progressPercent = React.useMemo(() => {
    let completed = 0;
    const total = 4;
    
    if (form.name.trim().length >= 2) completed++;
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(form.email.trim())) completed++;
    
    const cleanPhone = form.phone.replace(/\D/g, '');
    if (cleanPhone.length >= 10) completed++;
    
    if (form.agreeToTerms) completed++;
    
    return Math.round((completed / total) * 100);
  }, [form]);

  return (
    <section className="py-24 bg-brand-dark bg-grid-pattern relative" id="preorder">
      {/* Background glow orbs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] h-[350px] bg-brand-neon/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-brand-neon uppercase tracking-widest">Резервирование продукта</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2 uppercase">
            Станьте владельцем <br />
            <span className="text-brand-neon glow-neon-text">системы Bio-Guard V4.0</span>
          </h2>
          <p className="text-brand-text-muted mt-4 font-sans font-light">
            Забронируйте прибор сегодня со скидкой 40%. Первая краудфандинговая партия лимитирована (всего 1500 экземпляров на РФ). Доставка начнется в сентябре 2026 года.
          </p>
        </div>

        {/* Form Widget card container */}
        <div className="max-w-5xl mx-auto" id="preorder-grid-wrapper">
          
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.div
                key="preorder-form"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5 }}
                className="glass-panel rounded-3xl border border-white/5 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 shadow-2xl"
              >
                {/* Left Side: Product interactive visualization */}
                <div className="lg:col-span-5 bg-black/60 p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/5 relative">
                  
                  {/* Decorative background grid */}
                  <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
                  
                  {/* Top Badge */}
                  <div className="flex justify-between items-center z-10">
                    <span className="px-2.5 py-1 bg-brand-neon/10 border border-brand-neon/20 rounded-lg text-brand-neon font-mono text-3xs uppercase tracking-wider">
                      Crowdfunding Edition
                    </span>
                    <span className="text-xs font-mono text-brand-neon font-bold animate-pulse">● Осталось: 142 шт.</span>
                  </div>

                  {/* Dynamic Device Render Preview depending on selected color */}
                  <div className="my-8 flex flex-col items-center justify-center relative min-h-[220px] py-6 z-10" id="preorder-product-visualizer">
                    
                    {/* Shadow underneath */}
                    <div className="absolute bottom-4 w-40 h-4 bg-brand-neon/10 blur-md rounded-full" style={{ backgroundColor: color === 'black' ? 'rgba(255,255,255,0.03)' : color === 'silver' ? 'rgba(148,163,184,0.15)' : 'rgba(222,255,154,0.15)' }} />

                    {/* Shield aura */}
                    <motion.div 
                      className="absolute w-56 h-56 rounded-full border border-dashed flex items-center justify-center pointer-events-none"
                      style={{ 
                        borderColor: color === 'black' ? 'rgba(255,255,255,0.05)' : color === 'silver' ? 'rgba(148,163,184,0.15)' : 'rgba(222,255,154,0.15)',
                        backgroundColor: color === 'black' ? 'rgba(255,255,255,0.01)' : color === 'silver' ? 'rgba(148,163,184,0.01)' : 'rgba(222,255,154,0.01)'
                      }}
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                    />

                    {/* Physical device mockup vector */}
                    <motion.div 
                      key={color}
                      initial={{ opacity: 0, scale: 0.9, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="w-24 h-44 rounded-2xl bg-gradient-to-b from-brand-gray to-zinc-950 border-2 p-3.5 flex flex-col justify-between relative shadow-2xl overflow-hidden"
                      style={{ 
                        borderColor: color === 'black' ? 'rgba(255,255,255,0.1)' : color === 'silver' ? 'rgba(148,163,184,0.3)' : 'rgba(222,255,154,0.3)' 
                      }}
                    >
                      {/* Top Ventilation Slot */}
                      <div className="w-full h-10 bg-zinc-900 rounded-lg border border-white/5 grid grid-cols-4 gap-0.5 p-1">
                        {[...Array(12)].map((_, i) => (
                          <div 
                            key={i} 
                            className="bg-black rounded-sm"
                            style={{ 
                              borderColor: color === 'neon' ? 'rgba(222,255,154,0.1)' : 'transparent',
                              borderWidth: '0.5px'
                            }} 
                          />
                        ))}
                      </div>

                      {/* Optical trigger indicator led strip */}
                      <div className="w-full flex justify-center py-2">
                        <div 
                          className="w-1.5 h-1.5 rounded-full animate-ping"
                          style={{ backgroundColor: getColorHex() }}
                        />
                        <div 
                          className="w-1.5 h-1.5 rounded-full absolute"
                          style={{ backgroundColor: getColorHex() }}
                        />
                      </div>

                      {/* Custom brand accent lines and plates inside device */}
                      <div className="w-full h-8 flex items-center justify-center border-t border-b border-white/5 relative bg-black/40 rounded">
                        {/* Dynamic glow element */}
                        <div 
                          className="absolute w-4 h-4 rounded-full opacity-30 animate-pulse-glow"
                          style={{ backgroundColor: getColorHex(), boxShadow: `0 0 15px ${getColorHex()}` }}
                        />
                        <span className="text-[7px] font-mono text-white/50 tracking-widest uppercase">ACTIVE SHIELD</span>
                      </div>

                      {/* Bio-Guard minimal brand lettering */}
                      <div className="flex justify-between items-end">
                        <span className="text-[7px] font-mono text-white/30">BG-V4_SYS</span>
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: getColorHex() }} />
                      </div>
                    </motion.div>

                  </div>

                  {/* Selected Spec Labels */}
                  <div className="space-y-4 border-t border-white/5 pt-6 z-10" id="preorder-color-detail">
                    <div className="space-y-1">
                      <span className="text-2xs font-mono text-brand-text-muted uppercase">Цветовое исполнение:</span>
                      <h4 className="text-sm font-display font-bold text-white uppercase">{getColorLabel()}</h4>
                    </div>

                    {/* Color selector circles */}
                    <div className="flex space-x-3.5" id="preorder-color-palette">
                      
                      {/* Black */}
                      <button 
                        type="button"
                        onClick={() => { setColor('black'); setForm(prev => ({ ...prev, color: 'black' })); }}
                        className={`w-7 h-7 rounded-full bg-zinc-800 border-2 transition-all cursor-pointer ${color === 'black' ? 'border-brand-neon scale-110 glow-neon' : 'border-transparent hover:border-white/20'}`}
                        title="Carbon Black"
                      />

                      {/* Neon */}
                      <button 
                        type="button"
                        onClick={() => { setColor('neon'); setForm(prev => ({ ...prev, color: 'neon' })); }}
                        className={`w-7 h-7 rounded-full bg-brand-neon border-2 transition-all cursor-pointer ${color === 'neon' ? 'border-white scale-110 glow-neon-lg' : 'border-transparent hover:border-white/20'}`}
                        title="Bio Neon"
                      />

                      {/* Silver */}
                      <button 
                        type="button"
                        onClick={() => { setColor('silver'); setForm(prev => ({ ...prev, color: 'silver' })); }}
                        className={`w-7 h-7 rounded-full bg-slate-400 border-2 transition-all cursor-pointer ${color === 'silver' ? 'border-brand-neon scale-110 glow-neon' : 'border-transparent hover:border-white/20'}`}
                        title="Titanium Silver"
                      />

                    </div>
                  </div>

                </div>

                {/* Right Side: Interactive Purchase booking Form */}
                <form onSubmit={handleSubmit} className="p-8 sm:p-10 lg:col-span-7 flex flex-col justify-between space-y-8" id="preorder-form-el">
                  
                  {/* Pricing HUD */}
                  <div className="flex items-center justify-between bg-brand-gray/40 border border-white/5 p-5 rounded-2xl">
                    <div className="space-y-1">
                      <span className="text-3xs font-mono text-brand-text-muted uppercase tracking-widest">Спец-цена предзаказа:</span>
                      <div className="flex items-baseline space-x-3">
                        <span className="text-3xl font-display font-extrabold text-white tracking-tight glow-neon-text">4 790 ₽</span>
                        <span className="text-sm text-gray-500 font-mono line-through tracking-wider">7 990 ₽</span>
                      </div>
                    </div>
                    
                    <div className="bg-brand-neon/10 border border-brand-neon/20 py-2 px-3 rounded-xl flex items-center space-x-2 text-brand-neon">
                      <Ticket className="w-4 h-4 animate-bounce" />
                      <span className="text-xs font-mono font-semibold uppercase">Скидка -40%</span>
                    </div>
                  </div>

                  {/* Form fields */}
                  <div className="space-y-5" id="preorder-form-fields">
                    <h3 className="text-xs font-mono text-white/50 uppercase tracking-widest border-b border-white/5 pb-2">Контакты получателя</h3>

                    {/* Visual Real-Time Progress Bar */}
                    <div className="bg-white/5 border border-white/5 p-3 rounded-xl space-y-2" id="preorder-progress-container">
                      <div className="flex justify-between items-center text-3xs font-mono">
                        <span className="text-gray-400 uppercase tracking-wider">Заполнение формы резервации:</span>
                        <span className={`${progressPercent === 100 ? 'text-[#deff9a] font-bold' : 'text-gray-300'}`}>
                          {progressPercent}% {progressPercent === 100 && '✓ Готово'}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-black/60 rounded-full overflow-hidden relative">
                        <motion.div 
                          className="h-full rounded-full transition-colors duration-500"
                          style={{
                            backgroundColor: progressPercent === 100 ? '#deff9a' : '#38bdf8',
                            boxShadow: progressPercent === 100 ? '0 0 10px #deff9a' : 'none'
                          }}
                          initial={{ width: 0 }}
                          animate={{ width: `${progressPercent}%` }}
                          transition={{ type: "spring", stiffness: 80, damping: 15 }}
                        />
                      </div>
                    </div>
                    
                    {/* Name input */}
                    <div className="space-y-1.5 relative">
                      <label className="text-xs font-mono text-brand-text-muted flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5" /> ФИО:
                      </label>
                      <input 
                        type="text" 
                        name="name"
                        value={form.name}
                        onChange={handleInputChange}
                        placeholder="Константинопольский Константин"
                        className={`w-full px-4 py-3 bg-black/50 border ${errors.name ? 'border-red-500/50' : 'border-white/10 focus:border-brand-neon/50'} text-white rounded-lg outline-none font-sans text-sm transition-all`}
                        id="preorder-input-name"
                      />
                      {errors.name && <span className="text-2xs text-red-400 font-mono block mt-1">{errors.name}</span>}
                    </div>

                    {/* Email Input */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-brand-text-muted flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5" /> Email:
                      </label>
                      <input 
                        type="email" 
                        name="email"
                        value={form.email}
                        onChange={handleInputChange}
                        placeholder="customer@bioguard.ai"
                        className={`w-full px-4 py-3 bg-black/50 border ${errors.email ? 'border-red-500/50' : 'border-white/10 focus:border-brand-neon/50'} text-white rounded-lg outline-none font-sans text-sm transition-all`}
                        id="preorder-input-email"
                      />
                      {errors.email && <span className="text-2xs text-red-400 font-mono block mt-1">{errors.email}</span>}
                    </div>

                    {/* Phone Input */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-brand-text-muted flex items-center gap-1.5">
                        <Smartphone className="w-3.5 h-3.5" /> Номер телефона:
                      </label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={form.phone}
                        onChange={handleInputChange}
                        placeholder="+7 (999) 123-45-67"
                        className={`w-full px-4 py-3 bg-black/50 border ${errors.phone ? 'border-red-500/50' : 'border-white/10 focus:border-brand-neon/50'} text-white rounded-lg outline-none font-sans text-sm transition-all`}
                        id="preorder-input-phone"
                      />
                      {errors.phone && <span className="text-2xs text-red-400 font-mono block mt-1">{errors.phone}</span>}
                    </div>

                    {/* Agreement checkbox */}
                    <div className="flex items-start space-x-3 pt-2">
                      <input 
                        type="checkbox" 
                        name="agreeToTerms"
                        id="preorder-agree"
                        checked={form.agreeToTerms}
                        onChange={handleInputChange}
                        className="mt-1 w-4 h-4 rounded bg-black border-white/10 accent-brand-neon cursor-pointer"
                      />
                      <label htmlFor="preorder-agree" className="text-3xs text-brand-text-muted font-sans cursor-pointer leading-relaxed">
                        Я подтверждаю свое согласие на обработку персональных данных для резервирования Bio-Guard V4.0 по специальным тарифам краудфандинга.
                      </label>
                    </div>
                    {errors.agreeToTerms && <span className="text-2xs text-red-400 font-mono block mt-1">{errors.agreeToTerms}</span>}

                  </div>

                  {/* Submission and warranties */}
                  <div className="space-y-4 pt-4 border-t border-white/5" id="preorder-form-footer">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-4 bg-brand-neon hover:bg-brand-neon-hover disabled:bg-neutral-800 text-brand-dark font-sans font-bold text-center rounded-lg shadow-lg hover:shadow-brand-neon/20 transition-all duration-300 flex items-center justify-center space-x-2.5 cursor-pointer"
                      id="preorder-btn-submit"
                    >
                      {submitting ? (
                        <>
                          <RefreshCw className="w-5 h-5 animate-spin" />
                          <span className="font-mono">Шифрование бронирования...</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-5 h-5" />
                          <span>Подтвердить резерв за 4 790 ₽</span>
                        </>
                      )}
                    </button>

                    {/* Protection and warranty badges */}
                    <div className="flex justify-between items-center text-3xs font-mono text-brand-text-muted" id="preorder-warranties">
                      <span className="flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-brand-neon" /> 100% Возврат средств
                      </span>
                      <span className="flex items-center gap-1">
                        <CreditCard className="w-3.5 h-3.5 text-brand-neon" /> Оплата при получении
                      </span>
                      <span className="flex items-center gap-1">
                        <Gift className="w-3.5 h-3.5 text-brand-neon" /> Сменный эко-контейнер в подарок
                      </span>
                    </div>
                  </div>

                </form>
              </motion.div>
            ) : (
              // Success reservation card view!
              <motion.div
                key="preorder-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="glass-panel-neon rounded-3xl border border-brand-neon/30 p-8 sm:p-12 text-center shadow-2xl max-w-2xl mx-auto space-y-8 relative"
                id="preorder-success-card"
              >
                {/* Embedded checkmark graphic */}
                <div className="w-16 h-16 rounded-full bg-brand-neon/10 border-2 border-brand-neon flex items-center justify-center mx-auto animate-bounce">
                  <Check className="w-8 h-8 text-brand-neon" />
                </div>

                <div className="space-y-3">
                  <span className="text-2xs font-mono text-brand-neon uppercase tracking-widest font-semibold">Резерв подтвержден</span>
                  <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white uppercase">Спасибо за ваш заказ!</h3>
                  <p className="text-sm text-brand-text-muted font-sans font-light max-w-md mx-auto">
                    Ваш личный прибор Bio-Guard успешно зарезервирован. Наш специалист свяжется с вами по указанному номеру для подтверждения адреса доставки в ближайшее время.
                  </p>
                </div>

                {/* VIP Booking Receipt Mockup */}
                <div className="bg-black/80 border border-brand-neon/15 p-6 rounded-2xl text-left font-mono space-y-4 max-w-md mx-auto relative overflow-hidden" id="success-receipt">
                  <div className="absolute right-[-20px] top-[-20px] w-20 h-20 border border-brand-neon/10 rounded-full" />
                  
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-brand-text-muted text-xs">РЕЗЕРВНЫЙ НОМЕР:</span>
                    <span className="text-brand-neon font-bold text-sm glow-neon-text">{orderNumber}</span>
                  </div>

                  <div className="space-y-1.5 text-xs text-gray-300">
                    <div className="flex justify-between">
                      <span className="text-brand-text-muted">Получатель:</span>
                      <span className="text-white font-medium">{form.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-text-muted">Электронная почта:</span>
                      <span className="text-white font-medium">{form.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-text-muted">Телефон:</span>
                      <span className="text-white font-medium">{form.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-text-muted">Цвет корпуса:</span>
                      <span className="text-brand-neon font-semibold uppercase">{color}</span>
                    </div>
                  </div>

                  <div className="border-t border-dashed border-white/10 pt-3 flex justify-between items-center text-sm">
                    <span className="text-brand-text-muted font-bold">ИТОГО К ОПЛАТЕ:</span>
                    <span className="text-white font-bold font-display">4 790 ₽</span>
                  </div>
                </div>

                {/* Return button */}
                <button
                  type="button"
                  onClick={() => {
                    setIsSuccess(false);
                    setForm({ name: '', email: '', phone: '', color: 'neon', agreeToTerms: true });
                  }}
                  className="px-6 py-2.5 bg-brand-gray border border-white/5 hover:border-white/20 text-xs font-mono uppercase text-gray-400 hover:text-white rounded-lg transition-all cursor-pointer"
                  id="preorder-btn-back"
                >
                  Оформить еще один предзаказ
                </button>

              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
