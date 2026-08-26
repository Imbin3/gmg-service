import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { isHoneypotFilled } from '../utils/security';
import { INITIAL_REVIEWS } from '../data/mockData';
import type { ReviewItem } from '../data/mockData';

interface ReviewsSectionProps {
  onShowToast: (msg: string) => void;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ onShowToast }) => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'uz').substring(0, 2) as 'uz' | 'ru' | 'en';

  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    author: '',
    device: '',
    service: '',
    rating: 5,
    text: ''
  });
  const [honeypot, setHoneypot] = useState('');

  const getServiceText = (item: ReviewItem) => {
    if (lang === 'ru') return item.serviceRu;
    if (lang === 'en') return item.serviceEn;
    return item.serviceUz;
  };

  const getReviewText = (item: ReviewItem) => {
    if (lang === 'ru') return item.textRu;
    if (lang === 'en') return item.textEn;
    return item.textUz;
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (isHoneypotFilled(honeypot)) return;
    if (!newReview.author || !newReview.text || !newReview.device) {
      alert('Fill in required fields!');
      return;
    }
    const created: ReviewItem = {
      id: Date.now(),
      author: newReview.author,
      device: newReview.device,
      rating: Number(newReview.rating),
      date: 'Bugun',
      serviceUz: newReview.service || 'Umumiy tamirlash',
      serviceRu: newReview.service || 'Общий ремонт',
      serviceEn: newReview.service || 'General repair',
      textUz: newReview.text,
      textRu: newReview.text,
      textEn: newReview.text,
      verified: true
    };
    setReviews([created, ...reviews]);
    setShowReviewForm(false);
    setNewReview({ author: '', device: '', service: '', rating: 5, text: '' });
    onShowToast('Rahmat! Sharh bazaga qo\'shildi.');
  };

  return (
    <section id="reviews" className="section-padding" style={{ borderBottom: 'var(--border-thick)', background: '#ffffff' }}>
      <div className="container">
        <div className="section-title-wrap">
          <div>
            <span className="section-tag">{t('reviews.tag')}</span>
            <h2 className="section-title">{t('reviews.title')}</h2>
          </div>
          <button 
            className="brutal-btn"
            onClick={() => setShowReviewForm(!showReviewForm)}
            style={{ fontSize: '13px', padding: '10px 16px' }}
          >
            {showReviewForm ? t('reviews.btnCloseForm') : t('reviews.btnWrite')}
          </button>
        </div>

        {/* NEW REVIEW FORM */}
        {showReviewForm && (
          <div className="brutal-card" style={{ marginBottom: '40px', background: 'var(--bg-primary)', borderWidth: '4px' }}>
            <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '16px' }}>
              {t('reviews.formTitle')}
            </h3>
            <form onSubmit={handleAddReview} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* Honeypot — bots will fill this, humans won't see it */}
              <div style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0, overflow: 'hidden' }}>
                <label htmlFor="review-website">Website</label>
                <input
                  id="review-website"
                  type="text"
                  name="website"
                  autoComplete="off"
                  tabIndex={-1}
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 800, display: 'block', marginBottom: '4px' }}>{t('reviews.lblName')}</label>
                  <input 
                    type="text" 
                    className="brutal-input" 
                    placeholder="Timur"
                    value={newReview.author}
                    onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 800, display: 'block', marginBottom: '4px' }}>{t('reviews.lblCar')}</label>
                  <input 
                    type="text" 
                    className="brutal-input" 
                    placeholder="Asus ROG / PS5 / MFU"
                    value={newReview.device}
                    onChange={(e) => setNewReview({ ...newReview, device: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 800, display: 'block', marginBottom: '4px' }}>{t('reviews.lblService')}</label>
                  <input 
                    type="text" 
                    className="brutal-input" 
                    placeholder="BGA / Tamir"
                    value={newReview.service}
                    onChange={(e) => setNewReview({ ...newReview, service: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, display: 'block', marginBottom: '4px' }}>{t('reviews.lblText')}</label>
                <textarea 
                  className="brutal-input" 
                  rows={3} 
                  value={newReview.text}
                  onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      e.currentTarget.form?.requestSubmit();
                    }
                  }}
                  required
                />
              </div>

              <button type="submit" className="brutal-btn brutal-btn-dark" style={{ alignSelf: 'flex-start' }}>
                {t('reviews.btnSubmit')}
              </button>
            </form>
          </div>
        )}

        {/* REVIEWS GRID */}
        <div className="grid-3" style={{ gap: '24px' }}>
          {reviews.map((rev) => (
            <div key={rev.id} className="brutal-card" style={{ background: '#ffffff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '16px' }}>{rev.author}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{rev.device}</div>
                  </div>
                  <div className="brutal-badge brutal-badge-yellow" style={{ fontSize: '10px' }}>
                    {rev.date}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '2px', marginBottom: '12px', color: '#ffb703' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < rev.rating ? '#ffb703' : 'none'} stroke={i < rev.rating ? '#ffb703' : '#000'} />
                  ))}
                </div>

                <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--bg-accent)', marginBottom: '8px' }}>
                  [ {getServiceText(rev)} ]
                </div>

                <p style={{ fontSize: '13.5px', lineHeight: '1.5', color: 'var(--text-main)', marginBottom: '16px' }}>
                  "{getReviewText(rev)}"
                </p>
              </div>

              {rev.verified && (
                <div style={{ borderTop: 'var(--border-thin)', paddingTop: '8px', fontSize: '11px', fontWeight: 800, color: '#008000' }}>
                  {t('reviews.lblVerified')}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
