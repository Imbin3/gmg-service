import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { sendTelegramMessage, buildMessage } from '../utils/telegram';
import { checkRateLimit, getTimeUntilNextSubmit, isValidPhone, isHoneypotFilled } from '../utils/security';

interface LeadFormSectionProps {
  onShowToast: (msg: string) => void;
}

export const LeadFormSection: React.FC<LeadFormSectionProps> = ({ onShowToast }) => {
  const { t } = useTranslation();
  const [bottomForm, setBottomForm] = useState({
    name: '',
    phone: '',
    comment: ''
  });
  const [honeypot, setHoneypot] = useState('');

  const handleBottomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isHoneypotFilled(honeypot)) return;
    if (!checkRateLimit()) {
      onShowToast(t('modals.errRateLimit', { seconds: getTimeUntilNextSubmit() }));
      return;
    }
    if (!bottomForm.phone || !bottomForm.name) {
      alert('Fill in required fields!');
      return;
    }
    if (!isValidPhone(bottomForm.phone)) {
      onShowToast(t('modals.errInvalidPhone'));
      return;
    }

    const msg = buildMessage([
      `📩 <b>ЗАЯВКА [ПРЯМАЯ СВЯЗЬ С ГЛАВНЫМ ИНЖЕНЕРОМ]</b>`,
      `----------------------------------------`,
      { label: '👤 <b>Имя:</b>', value: bottomForm.name },
      { label: '📞 <b>Телефон:</b>', value: bottomForm.phone, type: 'code' },
      { label: '💬 <b>Описание поломки:</b>', value: bottomForm.comment || 'Не указано' }
    ]);

    try {
      await sendTelegramMessage(msg);
      onShowToast(`${t('leadForm.formTitle')} - OK!`);
      setBottomForm({ name: '', phone: '', comment: '' });
    } catch (err) {
      onShowToast(t('modals.errSendFailed'));
    }
  };

  return (
    <section style={{ background: 'var(--bg-dark)', color: '#ffffff', padding: '80px 0', borderBottom: 'var(--border-thick)' }}>
      <div className="container">
        <div className="grid-2" style={{ alignItems: 'center', gap: '40px' }}>
          <div>
            <span className="brutal-badge brutal-badge-yellow" style={{ marginBottom: '16px' }}>
              {t('leadForm.badge')}
            </span>
            <h2 style={{ fontSize: '40px', color: '#ffffff', fontWeight: 900, marginBottom: '20px', lineHeight: '1.1' }}>
              {t('leadForm.h2')}
            </h2>
            <p style={{ fontSize: '16px', color: '#cccccc', marginBottom: '24px', lineHeight: '1.6' }}>
              {t('leadForm.desc')}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: 'var(--bg-accent)' }}>
                <Check size={18} /> {t('leadForm.check1')}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: 'var(--bg-accent)' }}>
                <Check size={18} /> {t('leadForm.check2')}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: 'var(--bg-accent)' }}>
                <Check size={18} /> {t('leadForm.check3')}
              </div>
            </div>
          </div>

          <div className="brutal-card" style={{ background: '#ffffff', color: 'var(--text-main)', borderWidth: '4px' }}>
            <div style={{
              background: 'var(--bg-danger)',
              color: '#ffffff',
              padding: '10px 14px',
              fontWeight: 800,
              fontSize: '15px',
              marginBottom: '20px'
            }}>
              {t('leadForm.formTitle')}
            </div>

            <form onSubmit={handleBottomSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* Honeypot — bots will fill this, humans won't see it */}
              <div style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0, overflow: 'hidden' }}>
                <label htmlFor="lead-website">Website</label>
                <input
                  id="lead-website"
                  type="text"
                  name="website"
                  autoComplete="off"
                  tabIndex={-1}
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 800, display: 'block', marginBottom: '4px' }}>
                  {t('leadForm.lblName')}
                </label>
                <input 
                  type="text" 
                  className="brutal-input" 
                  placeholder={t('leadForm.namePlaceholder')}
                  value={bottomForm.name}
                  onChange={(e) => setBottomForm({ ...bottomForm, name: e.target.value })}
                  required
                />
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: 800, display: 'block', marginBottom: '4px' }}>
                  {t('leadForm.lblPhone')}
                </label>
                <input 
                  type="tel" 
                  className="brutal-input" 
                  placeholder="+998 (__) ___-__-__"
                  value={bottomForm.phone}
                  onChange={(e) => setBottomForm({ ...bottomForm, phone: e.target.value })}
                  required
                />
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: 800, display: 'block', marginBottom: '4px' }}>
                  {t('leadForm.lblComment')}
                </label>
                <textarea 
                  className="brutal-input"
                  rows={4}
                  placeholder={t('leadForm.commentPlaceholder')}
                  value={bottomForm.comment}
                  onChange={(e) => setBottomForm({ ...bottomForm, comment: e.target.value })}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      e.currentTarget.form?.requestSubmit();
                    }
                  }}
                />
              </div>

              <button type="submit" className="brutal-btn brutal-btn-dark" style={{ marginTop: '8px' }}>
                <ArrowRight size={20} />
                {t('leadForm.btnSubmit')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
