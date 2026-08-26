import React from 'react';
import { ShieldCheck, Clock, Truck, FileText } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const AdvantagesStrip: React.FC = () => {
  const { t } = useTranslation();
  return (
    <section style={{ background: 'var(--bg-dark)', color: '#ffffff', padding: '36px 0', borderBottom: 'var(--border-thick)' }}>
      <div className="container">
        <div className="grid-4">
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <div style={{ background: 'var(--bg-accent)', color: '#000', padding: '8px', border: 'var(--border-thin)' }}>
              <ShieldCheck size={24} />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: 700, color: 'var(--bg-accent)' }}>
                {t('advantages.a1Title')}
              </div>
              <div style={{ fontSize: '12px', color: '#cccccc', marginTop: '4px' }}>
                {t('advantages.a1Desc')}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <div style={{ background: 'var(--bg-accent)', color: '#000', padding: '8px', border: 'var(--border-thin)' }}>
              <Clock size={24} />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: 700, color: 'var(--bg-accent)' }}>
                {t('advantages.a2Title')}
              </div>
              <div style={{ fontSize: '12px', color: '#cccccc', marginTop: '4px' }}>
                {t('advantages.a2Desc')}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <div style={{ background: 'var(--bg-accent)', color: '#000', padding: '8px', border: 'var(--border-thin)' }}>
              <Truck size={24} />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: 700, color: 'var(--bg-accent)' }}>
                {t('advantages.a3Title')}
              </div>
              <div style={{ fontSize: '12px', color: '#cccccc', marginTop: '4px' }}>
                {t('advantages.a3Desc')}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <div style={{ background: 'var(--bg-accent)', color: '#000', padding: '8px', border: 'var(--border-thin)' }}>
              <FileText size={24} />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: 700, color: 'var(--bg-accent)' }}>
                {t('advantages.a4Title')}
              </div>
              <div style={{ fontSize: '12px', color: '#cccccc', marginTop: '4px' }}>
                {t('advantages.a4Desc')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
