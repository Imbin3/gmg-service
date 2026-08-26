import React, { useState, useRef } from 'react';
import { Tag, ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRICE_LIST, formatUzs } from '../data/mockData';
import type { PriceItem } from '../data/mockData';
import { CustomSelectModal } from './CustomSelectModal';

gsap.registerPlugin(ScrollTrigger);

interface PricesSectionProps {
  onOpenModal: (title: string) => void;
}

export const PricesSection: React.FC<PricesSectionProps> = ({ onOpenModal }) => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'uz').substring(0, 2) as 'uz' | 'ru' | 'en';
  const pricesRef = useRef<HTMLDivElement>(null);

  const [calcService, setCalcService] = useState('tp1');
  const [calcCarType, setCalcCarType] = useState<'laptop' | 'pc' | 'commercial'>('laptop');
  const [calcUrgent, setCalcUrgent] = useState(false);
  const [isSelectOpen, setIsSelectOpen] = useState(false);

// No scroll parallax in PricesSection for optimal reading

  const selectedPriceObj = PRICE_LIST.find(p => p.id === calcService) || PRICE_LIST[0];
  const deviceMultiplier = calcCarType === 'pc' ? 1.2 : calcCarType === 'commercial' ? 1.35 : 1.0;
  const urgentMultiplier = calcUrgent ? 1.3 : 1.0;
  const calculatedTotal = Math.round(selectedPriceObj.priceFromUzs * deviceMultiplier * urgentMultiplier);

  const getName = (item: PriceItem) => {
    if (lang === 'ru') return item.nameRu;
    if (lang === 'en') return item.nameEn;
    return item.nameUz;
  };

  const getTimeEst = (item: PriceItem) => {
    if (lang === 'ru') return item.timeEstimateRu;
    if (lang === 'en') return item.timeEstimateEn;
    return item.timeEstimateUz;
  };

  const getWarranty = (item: PriceItem) => {
    if (lang === 'ru') return item.warrantyRu;
    if (lang === 'en') return item.warrantyEn;
    return item.warrantyUz;
  };

  return (
    <section id="prices" ref={pricesRef} className="section-padding" style={{ borderBottom: 'var(--border-thick)', background: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="section-title-wrap">
          <div>
            <span className="section-tag">{t('prices.tag')}</span>
            <h2 className="section-title">{t('prices.title')}</h2>
          </div>
          <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
            {t('prices.note')}
          </div>
        </div>

        <div className="grid-2" style={{ gap: '40px', alignItems: 'start' }}>
          
          {/* PRICE LIST TABLE */}
          <div className="brutal-card prices-table-card" style={{ padding: 0, overflow: 'hidden', minWidth: 0 }}>
            <div style={{ background: 'var(--bg-dark)', color: '#ffffff', padding: '14px 20px', fontWeight: 800, fontSize: '16px' }}>
              {t('prices.tableTitle')}
            </div>

            <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ background: '#e5e5e0', borderBottom: 'var(--border-thick)' }}>
                    <th style={{ padding: '10px 8px', fontSize: '11px', fontWeight: 800 }}>{t('prices.thName')}</th>
                    <th style={{ padding: '10px 6px', fontSize: '11px', fontWeight: 800, whiteSpace: 'nowrap' }}>{t('prices.thTime')}</th>
                    <th style={{ padding: '10px 6px', fontSize: '11px', fontWeight: 800, whiteSpace: 'nowrap' }}>{t('prices.thPrice')}</th>
                    <th style={{ padding: '10px 6px', fontSize: '11px', fontWeight: 800 }}></th>
                  </tr>
                </thead>
                <tbody>
                  {PRICE_LIST.map((item, idx) => (
                    <tr key={item.id} style={{
                      borderBottom: '1px solid #0f0f11',
                      background: idx % 2 === 0 ? '#ffffff' : '#f9f9f5'
                    }}>
                      <td style={{ padding: '10px 8px', fontWeight: 700, fontSize: '12.5px', lineHeight: '1.2' }}>
                        {getName(item)}
                      </td>
                      <td style={{ padding: '10px 6px', fontSize: '11.5px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                        {getTimeEst(item)}
                      </td>
                      <td style={{ padding: '10px 6px', fontFamily: 'var(--font-heading)', fontSize: '14px', fontWeight: 700, whiteSpace: 'nowrap' }}>
                        {formatUzs(item.priceFromUzs)}
                      </td>
                      <td style={{ padding: '10px 6px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                        <button 
                          className="brutal-btn"
                          style={{ padding: '5px 8px', fontSize: '11px' }}
                          onClick={() => onOpenModal(`${t('prices.btnBook')}: ${getName(item)}`)}
                        >
                          {t('prices.btnBook')}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* INTERACTIVE ESTIMATOR / CALCULATOR */}
          <div className="brutal-card prices-calc-card" style={{ background: '#ffffff', borderWidth: '4px', minWidth: 0 }}>
            <div style={{
              background: 'var(--bg-accent)',
              color: '#000000',
              padding: '12px 16px',
              border: 'var(--border-thin)',
              fontFamily: 'var(--font-heading)',
              fontSize: '18px',
              fontWeight: 700,
              marginBottom: '20px'
            }}>
              {t('prices.calcTitle')}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 800, display: 'block', marginBottom: '8px' }}>
                  {t('prices.calcStep1')}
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
                    {getName(selectedPriceObj)} ({formatUzs(selectedPriceObj.priceFromUzs)})
                  </span>
                  <ChevronDown size={18} style={{ flexShrink: 0, marginLeft: '8px' }} />
                </button>
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: 800, display: 'block', marginBottom: '8px' }}>
                  {t('prices.calcStep2')}
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                  {[
                    { id: 'laptop', label: t('prices.carSedan') },
                    { id: 'pc', label: t('prices.carSuv') },
                    { id: 'commercial', label: t('prices.carCommercial') }
                  ].map(type => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setCalcCarType(type.id as any)}
                      style={{
                        padding: '10px 6px',
                        background: calcCarType === type.id ? 'var(--bg-dark)' : '#ffffff',
                        color: calcCarType === type.id ? 'var(--bg-accent)' : 'var(--text-main)',
                        border: 'var(--border-thick)',
                        fontWeight: 800,
                        fontSize: '11px',
                        cursor: 'pointer'
                      }}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  cursor: 'pointer',
                  background: 'var(--bg-primary)',
                  padding: '12px',
                  border: 'var(--border-thin)',
                  fontWeight: 700,
                  fontSize: '13px'
                }}>
                  <input 
                    type="checkbox"
                    checked={calcUrgent}
                    onChange={(e) => setCalcUrgent(e.target.checked)}
                    style={{ width: '18px', height: '18px', accentColor: '#0f0f11' }}
                  />
                  {t('prices.calcUrgent')}
                </label>
              </div>

              {/* CALCULATED RESULT BOX */}
              <div style={{
                background: 'var(--bg-dark)',
                color: '#ffffff',
                padding: '20px',
                border: 'var(--border-thick)',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '12px', color: 'var(--bg-accent)', fontWeight: 800 }}>
                  {t('prices.calcResultLbl')}
                </div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '38px', fontWeight: 900, margin: '6px 0', color: '#ffffff' }}>
                  ~ {formatUzs(calculatedTotal)}
                </div>
                <div style={{ fontSize: '12px', color: '#aaaaaa' }}>
                  {t('prices.calcTime')} {getTimeEst(selectedPriceObj)} | {t('prices.calcWarranty')} {getWarranty(selectedPriceObj)}
                </div>
              </div>

              <button 
                className="brutal-btn"
                onClick={() => onOpenModal(`${getName(selectedPriceObj)}: ${formatUzs(calculatedTotal)}`)}
                style={{ width: '100%' }}
              >
                <Tag size={18} />
                {t('prices.btnFixPrice')}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* BRUTALIST CUSTOM SELECT MODAL FOR ESTIMATOR */}
      <CustomSelectModal
        isOpen={isSelectOpen}
        title={t('prices.calcStep1')}
        options={PRICE_LIST.map(p => ({
          value: p.id,
          label: `${getName(p)} (${formatUzs(p.priceFromUzs)})`
        }))}
        selectedValue={calcService}
        onClose={() => setIsSelectOpen(false)}
        onSelect={(val) => setCalcService(val)}
      />
    </section>
  );
};
