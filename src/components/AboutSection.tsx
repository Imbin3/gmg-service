import React, { useLayoutEffect, useRef } from 'react';
import { Award, Layers, ShieldAlert } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const { t } = useTranslation();
  const aboutRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Soft background SVG parallax
      gsap.to('.about-parallax-svg', {
        y: -40,
        rotation: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });

      // Very subtle equipment card shift
      gsap.fromTo('.about-equip-card', 
        { y: 15 },
        {
          y: -15,
          ease: 'none',
          scrollTrigger: {
            trigger: aboutRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8
          }
        }
      );

      // Subtle bottom cards parallax
      const cards = gsap.utils.toArray<HTMLElement>('.about-parallax-card');
      cards.forEach((card, i) => {
        const offsets = [-15, 10, -15];
        gsap.fromTo(card,
          { y: offsets[i] },
          {
            y: -offsets[i],
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1
            }
          }
        );
      });
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={aboutRef} className="section-padding" style={{ borderBottom: 'var(--border-thick)', background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}>
      {/* FLOATING PARALLAX DECORATIVE SVG */}
      <div 
        className="about-parallax-svg" 
        style={{
          position: 'absolute',
          top: '15%',
          right: '2%',
          width: '200px',
          height: '200px',
          opacity: 0.05,
          pointerEvents: 'none',
          zIndex: 0
        }}
      >
        <svg viewBox="0 0 533 533.333" width="100%" height="100%">
          <path d="M338.355 175c0-6.906-5.597-12.5-12.5-12.5h-161.25c-6.906 0-12.5 5.594-12.5 12.5v161.25c0 6.906 5.594 12.5 12.5 12.5h161.25c6.903 0 12.5-5.594 12.5-12.5zm-26.25 148.75h-135V187.5h135zm0 0" fill="currentColor"/>
          <path d="M476.875 215c6.902 0 12.5-5.594 12.5-12.5s-5.598-12.5-12.5-12.5h-62.27v-27.5h30.891c6.906 0 12.5-5.594 12.5-12.5s-5.594-12.5-12.5-12.5H413.81c-4.575-26.387-25.297-47.016-51.704-51.477V54.336c0-6.906-5.597-12.5-12.5-12.5-6.906 0-12.5 5.594-12.5 12.5V85h-27.5V12.5c0-6.906-5.597-12.5-12.5-12.5-6.906 0-12.5 5.594-12.5 12.5V85h-27.5V54.336c0-6.906-5.597-12.5-12.5-12.5-6.906 0-12.5 5.594-12.5 12.5V85h-27.5V12.5c0-6.906-5.597-12.5-12.5-12.5-6.906 0-12.5 5.594-12.5 12.5V85h-27.5V54.336c0-6.906-5.597-12.5-12.5-12.5-6.906 0-12.5 5.594-12.5 12.5v31.687c-26.406 4.461-47.136 25.09-51.71 51.477H43.71c-6.906 0-12.5 5.594-12.5 12.5s5.594 12.5 12.5 12.5h30.894V190H12.332c-6.902 0-12.5 5.594-12.5 12.5S5.43 215 12.332 215h62.273v27.5H43.711c-6.906 0-12.5 5.594-12.5 12.5s5.594 12.5 12.5 12.5h30.894V295H12.332c-6.902 0-12.5 5.594-12.5 12.5S5.43 320 12.332 320h62.273v27.5H43.711c-6.906 0-12.5 5.594-12.5 12.5s5.594 12.5 12.5 12.5h31.684c4.546 26.488 25.238 47.273 51.71 51.934v31.691c0 6.902 5.594 12.5 12.5 12.5 6.903 0 12.5-5.598 12.5-12.5V425h27.5v62.5c0 6.906 5.594 12.5 12.5 12.5 6.903 0 12.5-5.594 12.5-12.5V425h27.5v31.125c0 6.902 5.594 12.5 12.5 12.5 6.903 0 12.5-5.598 12.5-12.5V425h27.5v62.5c0 6.906 5.594 12.5 12.5 12.5 6.903 0 12.5-5.594 12.5-12.5V425h27.5v31.125c0 6.902 5.594 12.5 12.5 12.5 6.903 0 12.5-5.598 12.5-12.5v-31.691c26.47-4.66 47.16-25.446 51.704-51.934h31.687c6.906 0 12.5-5.594 12.5-12.5s-5.594-12.5-12.5-12.5h-30.89V320h62.269c6.902 0 12.5-5.594 12.5-12.5s-5.598-12.5-12.5-12.5h-62.27v-27.5h30.891c6.906 0 12.5-5.594 12.5-12.5s-5.594-12.5-12.5-12.5h-30.89V215zM352.172 400h-1.098c-.367 0-.734-.055-1.105-.055s-.73.055-1.098.055h-50.484c-.36 0-.727-.055-1.098-.055-.375 0-.738.055-1.098.055h-50.488c-.363 0-.726-.055-1.098-.055-.37 0-.738.055-1.101.055h-50.488c-.36 0-.727-.055-1.098-.055s-.738.055-1.098.055h-50.484c-.367 0-.73-.055-1.102-.055s-.734.055-1.101.055h-1.098c-20.562.113-37.32-16.465-37.43-37.027v-1.262c0-.367.051-.738.051-1.117 0-.367-.05-.746-.05-1.106v-50.46c0-.372.05-.739.05-1.114s-.05-.75-.05-1.113v-50.457c0-.367.05-.739.05-1.114 0-.378-.05-.746-.05-1.113v-50.46c0-.368.05-.735.05-1.114 0-.375-.05-.746-.05-1.106v-50.464c0-.368.05-.739.05-1.11 0-.375-.05-.754-.05-1.113v-1.09c-.02-20.715 16.71-37.55 37.43-37.66h1.112c.356 0 .72.055 1.086.055.371 0 .73-.055 1.086-.055h50.508c.363 0 .723.055 1.09.055.371 0 .734-.055 1.09-.055h50.508c.359 0 .722.055 1.09.055.363 0 .726-.055 1.085-.055H296.2c.36 0 .723.055 1.09.055s.727-.055 1.09-.055h50.508c.355 0 .718.055 1.082.055.37 0 .734-.055 1.09-.055h1.113c20.719.11 37.453 16.945 37.433 37.66v1.09c0 .367-.058.738-.058 1.113 0 .371.058.746.058 1.11v50.464c0 .364-.058.731-.058 1.106 0 .379.058.754.058 1.113v50.461c0 .371-.058.735-.058 1.113 0 .375.058.75.058 1.114V306.8c0 .367-.058.738-.058 1.113s.058.75.058 1.113v50.461c0 .364-.058.739-.058 1.106 0 .379.058.754.058 1.117v1.086c-.015 20.562-16.695 37.21-37.253 37.203zm0 0" fill="currentColor"/>
        </svg>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="section-title-wrap">
          <div>
            <span className="section-tag">{t('about.tag')}</span>
            <h2 className="section-title">{t('about.title')}</h2>
          </div>
        </div>

        <div className="grid-2" style={{ gap: '40px', marginBottom: '48px' }}>
          <div>
            <h3 style={{ fontSize: '26px', fontWeight: 800, marginBottom: '16px' }}>
              {t('about.h3')}
            </h3>
            <p style={{ fontSize: '15px', lineHeight: '1.7', marginBottom: '16px', color: 'var(--text-main)' }}>
              {t('about.p1')}
            </p>
            <p style={{ fontSize: '15px', lineHeight: '1.7', color: 'var(--text-main)' }}>
              {t('about.p2')}
            </p>
          </div>

          {/* TECHNICAL EQUIPMENT LIST */}
          <div className="brutal-card about-equip-card" style={{ background: '#ffffff' }}>
            <div style={{
              background: 'var(--bg-dark)',
              color: 'var(--bg-accent)',
              padding: '10px 14px',
              fontWeight: 800,
              marginBottom: '16px',
              fontSize: '14px'
            }}>
              {t('about.boxTitle')}
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                { num: '[ 01 ]', text: t('about.eq1') },
                { num: '[ 02 ]', text: t('about.eq2') },
                { num: '[ 03 ]', text: t('about.eq3') },
                { num: '[ 04 ]', text: t('about.eq4') },
                { num: '[ 05 ]', text: t('about.eq5') }
              ].map((item, idx) => (
                <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontWeight: 700, fontSize: '14px', lineHeight: '1.4' }}>
                  <span className="brutal-badge brutal-badge-yellow" style={{ flexShrink: 0, whiteSpace: 'nowrap', marginTop: '2px' }}>
                    {item.num}
                  </span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CERTIFICATES / GUARANTEES GRID */}
        <div className="grid-3">
          <div className="brutal-card about-parallax-card" style={{ background: '#ffffff' }}>
            <Award size={32} style={{ marginBottom: '12px' }} />
            <h4 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '8px' }}>{t('about.c1Title')}</h4>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              {t('about.c1Desc')}
            </p>
          </div>

          <div className="brutal-card about-parallax-card" style={{ background: '#ffffff' }}>
            <Layers size={32} style={{ marginBottom: '12px' }} />
            <h4 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '8px' }}>{t('about.c2Title')}</h4>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              {t('about.c2Desc')}
            </p>
          </div>

          <div className="brutal-card about-parallax-card" style={{ background: '#ffffff' }}>
            <ShieldAlert size={32} style={{ marginBottom: '12px' }} />
            <h4 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '8px' }}>{t('about.c3Title')}</h4>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              {t('about.c3Desc')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
