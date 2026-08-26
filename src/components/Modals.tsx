import React, { useState } from 'react';
import { X, CheckSquare } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { formatUzs } from '../data/mockData';
import type { PortfolioItem } from '../data/mockData';
import { sendTelegramMessage, buildMessage } from '../utils/telegram';
import { checkRateLimit, getTimeUntilNextSubmit, isValidPhone, isHoneypotFilled } from '../utils/security';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const ToastNotification: React.FC<ToastProps> = ({ message, onClose }) => {
  const { t } = useTranslation();
  if (!message) return null;
  return (
    <div className="toast-notification-wrap" style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: 9999,
      background: 'var(--bg-accent)',
      color: 'var(--text-main)',
      border: 'var(--border-thick)',
      boxShadow: 'var(--shadow-hard-lg)',
      padding: '16px 24px',
      maxWidth: '450px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      fontWeight: 800
    }}>
      <CheckSquare size={28} />
      <div>
        <div style={{ fontSize: '12px', opacity: 0.8, textTransform: 'uppercase' }}>{t('modals.toastNotice')}</div>
        <div style={{ fontSize: '14px', marginTop: '2px' }}>{message}</div>
      </div>
      <button 
        onClick={onClose}
        style={{ background: 'none', border: 'none', cursor: 'pointer', marginLeft: 'auto' }}
      >
        <X size={20} />
      </button>
    </div>
  );
};

interface BookingModalProps {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, title, onClose, onShowToast }) => {
  const { t } = useTranslation();
  const [formState, setFormState] = useState({ name: '', phone: '', comment: '' });
  const [honeypot, setHoneypot] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isHoneypotFilled(honeypot)) return;
    if (!checkRateLimit()) {
      onShowToast(t('modals.errRateLimit', { seconds: getTimeUntilNextSubmit() }));
      return;
    }
    if (!isValidPhone(formState.phone)) {
      onShowToast(t('modals.errInvalidPhone'));
      return;
    }

    const msg = buildMessage([
      `🛠 <b>НОВАЯ ЗАПИСЬ В СЕРВИС [МОДАЛЬНОЕ ОКНО]</b>`,
      `----------------------------------------`,
      { label: '🎯 <b>Цель / Услуга:</b>', value: title || t('modals.bookingDefault') },
      { label: '👤 <b>Имя:</b>', value: formState.name },
      { label: '📞 <b>Телефон:</b>', value: formState.phone, type: 'code' },
      { label: '💬 <b>Комментарий:</b>', value: formState.comment || 'Не указан' }
    ]);

    try {
      await sendTelegramMessage(msg);
      onShowToast(t('modals.toastSuccess'));
      setFormState({ name: '', phone: '', comment: '' });
      onClose();
    } catch (err) {
      onShowToast(t('modals.errSendFailed'));
    }
  };

  return (
    <div onClick={onClose} style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.75)',
      zIndex: 99999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div className="brutal-card" onClick={(e) => e.stopPropagation()} style={{
        maxWidth: '480px',
        width: '100%',
        background: '#ffffff',
        borderWidth: '4px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'var(--bg-dark)',
          color: 'var(--bg-accent)',
          padding: '12px 16px',
          margin: '-24px -24px 20px -24px',
          borderBottom: 'var(--border-thick)'
        }}>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: 800 }}>
            [ {title || t('modals.bookingDefault')} ]
          </span>
          <button 
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: '#ffffff', cursor: 'pointer' }}
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Honeypot — bots will fill this, humans won't see it */}
          <div style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0, overflow: 'hidden' }}>
            <label htmlFor="modal-website">Website</label>
            <input
              id="modal-website"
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
              {t('modals.bookingTitleLbl')}
            </label>
            <input 
              type="text" 
              className="brutal-input" 
              placeholder={t('modals.bookingNamePlaceholder')} 
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              required 
            />
          </div>

          <div>
            <label style={{ fontSize: '12px', fontWeight: 800, display: 'block', marginBottom: '4px' }}>
              {t('modals.bookingPhoneLbl')}
            </label>
            <input 
              type="tel" 
              className="brutal-input" 
              placeholder="+998 (__) ___-__-__" 
              value={formState.phone}
              onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
              required 
            />
          </div>

          <div>
            <label style={{ fontSize: '12px', fontWeight: 800, display: 'block', marginBottom: '4px' }}>
              {t('modals.bookingCommentLbl')}
            </label>
            <textarea 
              className="brutal-input" 
              rows={3} 
              placeholder={t('modals.bookingCommentPlaceholder')} 
              value={formState.comment}
              onChange={(e) => setFormState({ ...formState, comment: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  e.currentTarget.form?.requestSubmit();
                }
              }}
            />
          </div>

          <button type="submit" className="brutal-btn" style={{ width: '100%', marginTop: '10px' }}>
            {t('modals.btnConfirm')}
          </button>
        </form>
      </div>
    </div>
  );
};

interface PortfolioModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onOpenBooking: (title: string) => void;
}

export const PortfolioModal: React.FC<PortfolioModalProps> = ({ item, onClose, onOpenBooking }) => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'uz').substring(0, 2) as 'uz' | 'ru' | 'en';

  if (!item) return null;

  const getTitle = () => {
    if (lang === 'ru') return item.titleRu;
    if (lang === 'en') return item.titleEn;
    return item.titleUz;
  };

  const getProblem = () => {
    if (lang === 'ru') return item.problemRu;
    if (lang === 'en') return item.problemEn;
    return item.problemUz;
  };

  const getSolution = () => {
    if (lang === 'ru') return item.solutionRu;
    if (lang === 'en') return item.solutionEn;
    return item.solutionUz;
  };

  const getTime = () => {
    if (lang === 'ru') return item.timeRu;
    if (lang === 'en') return item.timeEn;
    return item.timeUz;
  };

  return (
    <div onClick={onClose} style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.8)',
      zIndex: 99999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div className="brutal-card" onClick={(e) => e.stopPropagation()} style={{
        maxWidth: '650px',
        width: '100%',
        background: '#ffffff',
        borderWidth: '4px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'var(--bg-dark)',
          color: 'var(--bg-accent)',
          padding: '12px 16px',
          margin: '-24px -24px 20px -24px',
          borderBottom: 'var(--border-thick)'
        }}>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: 800 }}>
            {t('modals.repTitle')}{item.code} ]
          </span>
          <button 
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: '#ffffff', cursor: 'pointer' }}
          >
            <X size={24} />
          </button>
        </div>

        <div>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
            <span className="brutal-badge brutal-badge-yellow">{item.device}</span>
            <span className="brutal-badge">{item.year}</span>
          </div>

          <h3 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '16px' }}>
            {getTitle()}
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
            <div style={{ background: 'var(--bg-primary)', padding: '12px', border: 'var(--border-thin)' }}>
              <div style={{ fontWeight: 800, color: 'var(--bg-danger)', fontSize: '12px' }}>
                {t('modals.lblDiag')}
              </div>
              <div style={{ fontSize: '14px', marginTop: '4px' }}>{getProblem()}</div>
            </div>

            <div style={{ background: '#f0fff0', padding: '12px', border: 'var(--border-thin)' }}>
              <div style={{ fontWeight: 800, color: '#008000', fontSize: '12px' }}>
                {t('modals.lblRes')}
              </div>
              <div style={{ fontSize: '14px', marginTop: '4px' }}>{getSolution()}</div>
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px',
            borderTop: 'var(--border-thick)',
            paddingTop: '16px',
            marginBottom: '20px'
          }}>
            <div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{t('modals.lblTime')}</div>
              <div style={{ fontWeight: 800, fontSize: '16px' }}>{getTime()}</div>
            </div>
            <div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{t('modals.lblPrice')}</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', fontWeight: 800 }}>
                {formatUzs(item.priceUzs)}
              </div>
            </div>
          </div>

          <button 
            className="brutal-btn"
            onClick={() => {
              const itemTitle = getTitle();
              onClose();
              onOpenBooking(itemTitle);
            }}
            style={{ width: '100%' }}
          >
            {t('modals.btnSame')}
          </button>
        </div>
      </div>
    </div>
  );
};
