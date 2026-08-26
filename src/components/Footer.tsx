import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const Footer: React.FC = () => {
  const { t } = useTranslation();
  return (
    <footer id="contacts" style={{ background: '#ffffff', paddingTop: '60px', paddingBottom: '30px', textAlign: 'center' }}>
      <div className="container">
        <div className="grid-4" style={{ marginBottom: '48px', gap: '32px' }}>
          
          {/* FOOTER COL 1 */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', fontWeight: 900, marginBottom: '12px' }}>
              {t('footer.aboutTitle')}
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px', maxWidth: '300px' }}>
              {t('footer.aboutDesc')}
            </p>
            <div className="brutal-badge brutal-badge-yellow">
              {t('footer.ogrn')}
            </div>
          </div>

          {/* FOOTER COL 2 */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ fontWeight: 800, fontSize: '14px', marginBottom: '12px', textTransform: 'uppercase' }}>
              {t('footer.contactsTitle')}
            </div>
            <div style={{ fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={16} />
                {t('footer.address')}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={16} />
                {t('footer.phone')}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={16} />
                {t('footer.schedule')}
              </div>
            </div>
          </div>

          {/* FOOTER COL 3 */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ fontWeight: 800, fontSize: '14px', marginBottom: '12px', textTransform: 'uppercase' }}>
              {t('footer.navTitle')}
            </div>
            <div style={{ fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '6px', fontWeight: 700, alignItems: 'center' }}>
              <a href="#services" style={{ color: 'inherit', textDecoration: 'none' }}>{t('header.navServices')}</a>
              <a href="#portfolio" style={{ color: 'inherit', textDecoration: 'none' }}>{t('header.navPortfolio')}</a>
              <a href="#prices" style={{ color: 'inherit', textDecoration: 'none' }}>{t('header.navPrices')}</a>
              <a href="#reviews" style={{ color: 'inherit', textDecoration: 'none' }}>{t('header.navReviews')}</a>
              <a href="#about" style={{ color: 'inherit', textDecoration: 'none' }}>{t('header.navAbout')}</a>
            </div>
          </div>

          {/* FOOTER COL 4 MAP SIMULATION */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ fontWeight: 800, fontSize: '14px', marginBottom: '12px', textTransform: 'uppercase' }}>
              {t('footer.mapTitle')}
            </div>
            <div style={{
              background: 'var(--bg-primary)',
              border: 'var(--border-thick)',
              padding: '16px',
              textAlign: 'center',
              width: '100%',
              maxWidth: '280px'
            }}>
              <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--text-muted)' }}>{t('footer.gpsLbl')}</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: 700, margin: '4px 0' }}>
                41.2995° N, 69.2401° E
              </div>
              <button 
                className="brutal-btn brutal-btn-dark"
                onClick={() => window.open('https://yandex.uz/maps', '_blank')}
                style={{ width: '100%', fontSize: '11px', padding: '8px', marginTop: '8px' }}
              >
                {t('footer.btnNav')}
              </button>
            </div>
          </div>

        </div>

        <div style={{
          borderTop: 'var(--border-thick)',
          paddingTop: '20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          fontSize: '12px',
          color: 'var(--text-muted)',
          textAlign: 'center'
        }}>
          <div>
            {t('footer.copy')}
          </div>
          <div>
            {t('footer.policy')}
          </div>
        </div>
      </div>
    </footer>
  );
};
