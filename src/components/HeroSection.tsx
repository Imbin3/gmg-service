import React, { useState, useLayoutEffect, useRef } from 'react';
import { Cpu, Calendar as CalendarIcon, Clock, ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import { BrutalCalendarModal } from '../components/BrutalCalendarModal';
import { CustomSelectModal } from '../components/CustomSelectModal';
import { sendTelegramMessage, buildMessage } from '../utils/telegram';
import { checkRateLimit, getTimeUntilNextSubmit, isValidPhone, isHoneypotFilled } from '../utils/security';

interface HeroSectionProps {
  onShowToast: (msg: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onShowToast }) => {
  const { t } = useTranslation();
  const heroRef = useRef<HTMLDivElement>(null);

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isSelectOpen, setIsSelectOpen] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [heroForm, setHeroForm] = useState({
    name: '',
    phone: '',
    car: '',
    serviceType: '',
    customProblem: '',
    date: '',
    time: '11:00'
  });

  const serviceOptions = [
    { value: t('hero.opt1'), label: t('hero.opt1') },
    { value: t('hero.opt2'), label: t('hero.opt2') },
    { value: t('hero.opt3'), label: t('hero.opt3') },
    { value: t('hero.opt4'), label: t('hero.opt4') },
    { value: t('hero.opt5'), label: t('hero.opt5') },
    { value: t('hero.opt6'), label: t('hero.opt6') },
    { value: 'CUSTOM', label: t('hero.optCustom') }
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance Animation
      gsap.fromTo(
        '.hero-anim',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' }
      );

      // Strong Parallax ONLY for Background SVGs
      gsap.to('.parallax-bg-svg-1', {
        y: -250,
        rotation: 120,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5
        }
      });

      gsap.to('.parallax-bg-svg-2', {
        y: -180,
        rotation: -90,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isHoneypotFilled(honeypot)) return;
    if (!checkRateLimit()) {
      onShowToast(t('modals.errRateLimit', { seconds: getTimeUntilNextSubmit() }));
      return;
    }
    if (!heroForm.phone || !heroForm.name) {
      alert('Fill in name and phone!');
      return;
    }
    if (!isValidPhone(heroForm.phone)) {
      onShowToast(t('modals.errInvalidPhone'));
      return;
    }
    const visitInfo = heroForm.date ? `${heroForm.date} @ ${heroForm.time}` : 'TBD';
    const selectedServiceLabel = serviceOptions.find(o => o.value === heroForm.serviceType)?.label || t('hero.opt1');

    const msg = buildMessage([
      `⚡ <b>НОВАЯ ЗАЯВКА С САЙТА [ГЛАВНАЯ ФОРМА]</b>`,
      `----------------------------------------`,
      { label: '👤 <b>Имя:</b>', value: heroForm.name },
      { label: '📞 <b>Телефон:</b>', value: heroForm.phone, type: 'code' },
      { label: '💻 <b>Устройство:</b>', value: heroForm.car || 'Не указано' },
      { label: '🛠 <b>Услуга:</b>', value: selectedServiceLabel },
      ...(heroForm.serviceType === 'CUSTOM' ? [{ label: '⚠️ <b>Своя проблема:</b>', value: heroForm.customProblem }] : []),
      { label: '📅 <b>Дата и время визита:</b>', value: visitInfo }
    ]);

    try {
      await sendTelegramMessage(msg);
      onShowToast(`${t('hero.formTitle')} - OK! (${visitInfo})`);
      setHeroForm({ name: '', phone: '', car: '', serviceType: t('hero.opt1'), customProblem: '', date: '', time: '11:00' });
    } catch (err) {
      onShowToast(t('modals.errSendFailed'));
    }
  };

  const handleSelectDateTime = (dateStr: string, timeStr: string) => {
    setHeroForm({
      ...heroForm,
      date: dateStr,
      time: timeStr
    });
  };

  return (
    <section ref={heroRef} className="hero-section" style={{
      background: '#ffffff',
      borderBottom: 'var(--border-thick)',
      paddingTop: '60px',
      paddingBottom: '60px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* FLOATING PARALLAX DECORATIVE SVGS */}
      <div 
        className="parallax-bg-svg-1" 
        style={{
          position: 'absolute',
          top: '5%',
          left: '2%',
          width: '140px',
          height: '140px',
          opacity: 0.12,
          pointerEvents: 'none',
          zIndex: 0
        }}
      >
        <svg viewBox="0 0 48 48" width="100%" height="100%">
          <path d="M46 30.8h-9v-2.5h3.1c.8 0 1.5-.7 1.5-1.5s-.7-1.5-1.5-1.5H37v-2.5h9c.8 0 1.5-.7 1.5-1.5s-.7-1.5-1.5-1.5h-9v-2.5h3.1c.8 0 1.5-.7 1.5-1.5s-.7-1.5-1.5-1.5H37v-1.7c0-.8-.7-1.5-1.5-1.5h-1.7V7.9c0-.8-.7-1.5-1.5-1.5s-1.5.7-1.5 1.5V11h-2.5V2c0-.8-.7-1.5-1.5-1.5s-1.5.7-1.5 1.5v9h-2.5V7.9c0-.8-.7-1.5-1.5-1.5s-1.5.7-1.5 1.5V11h-2.5V2c0-.8-.7-1.5-1.5-1.5s-1.6.7-1.6 1.5v9h-1.7c-.8 0-1.5.7-1.5 1.5v1.7H7.9c-.8 0-1.5.7-1.5 1.5s.7 1.5 1.5 1.5H11v2.5H2c-.8 0-1.5.7-1.5 1.5s.7 1.5 1.5 1.5h9v2.5H7.9c-.8 0-1.5.7-1.5 1.5s.7 1.5 1.5 1.5H11v2.5H2c-.8 0-1.5.7-1.5 1.5s.7 1.5 1.5 1.5h9v1.7c0 .8.7 1.5 1.5 1.5h1.7v9c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5v-9h2.5V40c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5v-3h2.5v9c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5v-9h2.5v3.1c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5V37h1.7c.8 0 1.5-.7 1.5-1.5v-1.7h9c.8 0 1.5-.7 1.5-1.5s-.6-1.5-1.4-1.5" fill="#000000"/>
        </svg>
      </div>

      <div 
        className="parallax-bg-svg-2" 
        style={{
          position: 'absolute',
          bottom: '8%',
          right: '4%',
          width: '180px',
          height: '180px',
          opacity: 0.12,
          pointerEvents: 'none',
          zIndex: 0
        }}
      >
        <svg viewBox="0 0 533 533.333" width="100%" height="100%">
          <path d="M338.355 175c0-6.906-5.597-12.5-12.5-12.5h-161.25c-6.906 0-12.5 5.594-12.5 12.5v161.25c0 6.906 5.594 12.5 12.5 12.5h161.25c6.903 0 12.5-5.594 12.5-12.5zm-26.25 148.75h-135V187.5h135zm0 0" fill="#000000"/>
          <path d="M476.875 215c6.902 0 12.5-5.594 12.5-12.5s-5.598-12.5-12.5-12.5h-62.27v-27.5h30.891c6.906 0 12.5-5.594 12.5-12.5s-5.594-12.5-12.5-12.5H413.81c-4.575-26.387-25.297-47.016-51.704-51.477V54.336c0-6.906-5.597-12.5-12.5-12.5-6.906 0-12.5 5.594-12.5 12.5V85h-27.5V12.5c0-6.906-5.597-12.5-12.5-12.5-6.906 0-12.5 5.594-12.5 12.5V85h-27.5V54.336c0-6.906-5.597-12.5-12.5-12.5-6.906 0-12.5 5.594-12.5 12.5V85h-27.5V12.5c0-6.906-5.597-12.5-12.5-12.5-6.906 0-12.5 5.594-12.5 12.5V85h-27.5V54.336c0-6.906-5.597-12.5-12.5-12.5-6.906 0-12.5 5.594-12.5 12.5v31.687c-26.406 4.461-47.136 25.09-51.71 51.477H43.71c-6.906 0-12.5 5.594-12.5 12.5s5.594 12.5 12.5 12.5h30.894V190H12.332c-6.902 0-12.5 5.594-12.5 12.5S5.43 215 12.332 215h62.273v27.5H43.711c-6.906 0-12.5 5.594-12.5 12.5s5.594 12.5 12.5 12.5h30.894V295H12.332c-6.902 0-12.5 5.594-12.5 12.5S5.43 320 12.332 320h62.273v27.5H43.711c-6.906 0-12.5 5.594-12.5 12.5s5.594 12.5 12.5 12.5h31.684c4.546 26.488 25.238 47.273 51.71 51.934v31.691c0 6.902 5.594 12.5 12.5 12.5 6.903 0 12.5-5.598 12.5-12.5V425h27.5v62.5c0 6.906 5.594 12.5 12.5 12.5 6.903 0 12.5-5.594 12.5-12.5V425h27.5v31.125c0 6.902 5.594 12.5 12.5 12.5 6.903 0 12.5-5.598 12.5-12.5V425h27.5v62.5c0 6.906 5.594 12.5 12.5 12.5 6.903 0 12.5-5.594 12.5-12.5V425h27.5v31.125c0 6.902 5.594 12.5 12.5 12.5 6.903 0 12.5-5.598 12.5-12.5v-31.691c26.47-4.66 47.16-25.446 51.704-51.934h31.687c6.906 0 12.5-5.594 12.5-12.5s-5.594-12.5-12.5-12.5h-30.89V320h62.269c6.902 0 12.5-5.594 12.5-12.5s-5.598-12.5-12.5-12.5h-62.27v-27.5h30.891c6.906 0 12.5-5.594 12.5-12.5s-5.594-12.5-12.5-12.5h-30.89V215zM352.172 400h-1.098c-.367 0-.734-.055-1.105-.055s-.73.055-1.098.055h-50.484c-.36 0-.727-.055-1.098-.055-.375 0-.738.055-1.098.055h-50.488c-.363 0-.726-.055-1.098-.055-.37 0-.738.055-1.101.055h-50.488c-.36 0-.727-.055-1.098-.055s-.738.055-1.098.055h-50.484c-.367 0-.73-.055-1.102-.055s-.734.055-1.101.055h-1.098c-20.562.113-37.32-16.465-37.43-37.027v-1.262c0-.367.051-.738.051-1.117 0-.367-.05-.746-.05-1.106v-50.46c0-.372.05-.739.05-1.114s-.05-.75-.05-1.113v-50.457c0-.367.05-.739.05-1.114 0-.378-.05-.746-.05-1.113v-50.46c0-.368.05-.735.05-1.114 0-.375-.05-.746-.05-1.106v-50.464c0-.368.05-.739.05-1.11 0-.375-.05-.754-.05-1.113v-1.09c-.02-20.715 16.71-37.55 37.43-37.66h1.112c.356 0 .72.055 1.086.055.371 0 .73-.055 1.086-.055h50.508c.363 0 .723.055 1.09.055.371 0 .734-.055 1.09-.055h50.508c.359 0 .722.055 1.09.055.363 0 .726-.055 1.085-.055H296.2c.36 0 .723.055 1.09.055s.727-.055 1.09-.055h50.508c.355 0 .718.055 1.082.055.37 0 .734-.055 1.09-.055h1.113c20.719.11 37.453 16.945 37.433 37.66v1.09c0 .367-.058.738-.058 1.113 0 .371.058.746.058 1.11v50.464c0 .364-.058.731-.058 1.106 0 .379.058.754.058 1.113v50.461c0 .371-.058.735-.058 1.113 0 .375.058.75.058 1.114V306.8c0 .367-.058.738-.058 1.113s.058.75.058 1.113v50.461c0 .364-.058.739-.058 1.106 0 .379.058.754.058 1.117v1.086c-.015 20.562-16.695 37.21-37.253 37.203zm0 0" fill="#000000"/>
        </svg>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="grid-2" style={{ alignItems: 'stretch' }}>
          
          {/* HERO LEFT COLUMN */}
          <div className="hero-left-col" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div className="hero-anim" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px' }}>
                <span className="brutal-badge brutal-badge-danger">
                  {t('hero.badgeQuality')}
                </span>
                <span className="brutal-badge">
                  {t('hero.badgeIso')}
                </span>
              </div>

              <h1 className="hero-title hero-anim" style={{
                fontSize: '46px',
                fontWeight: 900,
                lineHeight: '1.3',
                marginBottom: '24px',
                letterSpacing: '-0.5px'
              }}>
                {t('hero.titleMain')}{' '}
                <span style={{ 
                  background: 'var(--bg-accent)', 
                  padding: '4px 12px', 
                  border: 'var(--border-thick)',
                  display: 'inline-block',
                  margin: '4px 0',
                  boxShadow: '3px 3px 0px #0f0f11'
                }}>
                  {t('hero.titleAccent')}
                </span>
              </h1>

              <p className="hero-subtitle hero-anim" style={{
                fontSize: '16px',
                color: 'var(--text-muted)',
                marginBottom: '32px',
                maxWidth: '560px',
                lineHeight: '1.6'
              }}>
                {t('hero.subtitle')}
              </p>
            </div>

            {/* STATS STRIP */}
            <div className="hero-stats-strip hero-anim" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '16px',
              borderTop: 'var(--border-thick)',
              paddingTop: '24px'
            }}>
              <div style={{ borderRight: 'var(--border-thin)', paddingRight: '8px' }}>
                <div className="hero-stat-num" style={{ fontFamily: 'var(--font-heading)', fontSize: '36px', fontWeight: 900, color: 'var(--text-main)' }}>
                  {t('hero.expYears')}
                </div>
                <div className="hero-stat-desc" style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)' }}>
                  {t('hero.expYearsDesc')}
                </div>
              </div>

              <div style={{ borderRight: 'var(--border-thin)', paddingRight: '8px' }}>
                <div className="hero-stat-num" style={{ fontFamily: 'var(--font-heading)', fontSize: '36px', fontWeight: 900, color: 'var(--text-main)' }}>
                  {t('hero.repairedCars')}
                </div>
                <div className="hero-stat-desc" style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)' }}>
                  {t('hero.repairedCarsDesc')}
                </div>
              </div>

              <div>
                <div className="hero-stat-num" style={{ fontFamily: 'var(--font-heading)', fontSize: '36px', fontWeight: 900, color: 'var(--bg-danger)' }}>
                  {t('hero.warranty')}
                </div>
                <div className="hero-stat-desc" style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)' }}>
                  {t('hero.warrantyDesc')}
                </div>
              </div>
            </div>
          </div>

          {/* HERO RIGHT COLUMN - APPLICATION FORM */}
          <div className="brutal-card hero-form-card hero-anim" style={{
            background: 'var(--bg-primary)',
            borderWidth: '4px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}>
            <div style={{
              background: 'var(--bg-dark)',
              color: '#ffffff',
              padding: '12px 16px',
              border: 'var(--border-thin)',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '15px', fontWeight: 700, letterSpacing: '1px' }}>
                {t('hero.formTitle')}
              </span>
              <span style={{ background: 'var(--bg-accent)', color: '#000', fontSize: '11px', fontWeight: 800, padding: '2px 6px' }}>
                {t('hero.formDiscount')}
              </span>
            </div>

            <form onSubmit={handleHeroSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Honeypot — bots will fill this, humans won't see it */}
              <div style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0, overflow: 'hidden' }}>
                <label htmlFor="hero-website">Website</label>
                <input
                  id="hero-website"
                  type="text"
                  name="website"
                  autoComplete="off"
                  tabIndex={-1}
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 800, display: 'block', marginBottom: '6px' }}>
                  {t('hero.nameLabel')}
                </label>
                <input 
                  type="text" 
                  className="brutal-input" 
                  placeholder={t('hero.namePlaceholder')}
                  value={heroForm.name}
                  onChange={(e) => setHeroForm({ ...heroForm, name: e.target.value })}
                  required
                />
              </div>

              <div className="hero-form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 800, display: 'block', marginBottom: '6px' }}>
                    {t('hero.phoneLabel')}
                  </label>
                  <input 
                    type="tel" 
                    className="brutal-input" 
                    placeholder="+998 (__) ___-__-__"
                    value={heroForm.phone}
                    onChange={(e) => setHeroForm({ ...heroForm, phone: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 800, display: 'block', marginBottom: '6px' }}>
                    {t('hero.carLabel')}
                  </label>
                  <input 
                    type="text" 
                    className="brutal-input" 
                    placeholder={t('hero.carPlaceholder')}
                    value={heroForm.car}
                    onChange={(e) => setHeroForm({ ...heroForm, car: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: 800, display: 'block', marginBottom: '6px' }}>
                  {t('hero.serviceLabel')}
                </label>
                <button
                  type="button"
                  onClick={() => setIsSelectOpen(true)}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: '#ffffff',
                    color: 'var(--text-main)',
                    border: 'var(--border-thick)',
                    boxShadow: '3px 3px 0px #0f0f11',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontWeight: 800,
                    fontSize: '13.5px',
                    textAlign: 'left'
                  }}
                >
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {serviceOptions.find(o => o.value === heroForm.serviceType)?.label || t('hero.opt1')}
                  </span>
                  <ChevronDown size={18} style={{ flexShrink: 0, marginLeft: '8px' }} />
                </button>
              </div>

              {heroForm.serviceType === 'CUSTOM' && (
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 800, display: 'block', marginBottom: '6px', color: 'var(--bg-danger)' }}>
                    {t('hero.customProblemLabel')}
                  </label>
                  <textarea
                    className="brutal-input"
                    rows={3}
                    placeholder={t('hero.customProblemPlaceholder')}
                    value={heroForm.customProblem}
                    onChange={(e) => setHeroForm({ ...heroForm, customProblem: e.target.value })}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        e.currentTarget.form?.requestSubmit();
                      }
                    }}
                    required
                  />
                </div>
              )}

              {/* CUSTOM BRUTALIST CALENDAR TRIGGER BUTTON */}
              <div>
                <label style={{ fontSize: '12px', fontWeight: 800, display: 'block', marginBottom: '6px' }}>
                  {t('hero.dateLabel')}
                </label>
                <button
                  type="button"
                  onClick={() => setIsCalendarOpen(true)}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: heroForm.date ? 'var(--bg-accent)' : '#ffffff',
                    color: 'var(--text-main)',
                    border: 'var(--border-thick)',
                    boxShadow: '3px 3px 0px #0f0f11',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontWeight: 800,
                    fontSize: '14px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CalendarIcon size={18} />
                    <span>
                      {heroForm.date ? `${heroForm.date}` : '[ CLICK TO PICK DATE ]'}
                    </span>
                  </div>
                  
                  {heroForm.date && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#0f0f11', color: 'var(--bg-accent)', padding: '2px 8px', fontSize: '12px' }}>
                      <Clock size={14} />
                      {heroForm.time}
                    </div>
                  )}
                </button>
              </div>

              <button type="submit" className="brutal-btn" style={{ width: '100%', marginTop: '8px' }}>
                <Cpu size={20} />
                {t('hero.submitBtn')}
              </button>

              <div style={{ fontSize: '11px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '4px' }}>
                {t('hero.privacy')}
              </div>
            </form>
          </div>

        </div>
      </div>

      {/* BRUTALIST CALENDAR MODAL */}
      <BrutalCalendarModal
        isOpen={isCalendarOpen}
        selectedDate={heroForm.date}
        selectedTime={heroForm.time}
        onClose={() => setIsCalendarOpen(false)}
        onSelectDateTime={handleSelectDateTime}
      />

      {/* BRUTALIST CUSTOM SELECT MODAL */}
      <CustomSelectModal
        isOpen={isSelectOpen}
        title={t('hero.serviceLabel')}
        options={serviceOptions}
        selectedValue={heroForm.serviceType || t('hero.opt1')}
        onClose={() => setIsSelectOpen(false)}
        onSelect={(val) => setHeroForm({ ...heroForm, serviceType: val })}
      />
    </section>
  );
};
