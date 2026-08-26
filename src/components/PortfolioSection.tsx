import React, { useState, useRef, useLayoutEffect } from 'react';
import { Search, ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import { PORTFOLIO_DATA, formatUzs } from '../data/mockData';
import type { PortfolioItem } from '../data/mockData';

interface PortfolioSectionProps {
  onSelectPortfolio: (item: PortfolioItem) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onSelectPortfolio }) => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'uz').substring(0, 2) as 'uz' | 'ru' | 'en';
  const [portfolioFilter, setPortfolioFilter] = useState<'all' | 'laptop' | 'pc' | 'console' | 'printer' | 'bga'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const gridRef = useRef<HTMLDivElement>(null);
  const ITEMS_PER_PAGE = 6;

  const filteredPortfolio = portfolioFilter === 'all' 
    ? PORTFOLIO_DATA 
    : PORTFOLIO_DATA.filter(item => item.category === portfolioFilter);

  const totalPages = Math.ceil(filteredPortfolio.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedPortfolio = filteredPortfolio.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // GSAP Smooth Transition on Page / Filter Change
  useLayoutEffect(() => {
    if (!gridRef.current) return;
    const ctx = gsap.context(() => {
      // Filter Entrance
      gsap.fromTo(
        gridRef.current!.children,
        { opacity: 0, y: 20, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.05, ease: 'power2.out' }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [currentPage, portfolioFilter]);

  const handleFilterChange = (filter: 'all' | 'laptop' | 'pc' | 'console' | 'printer' | 'bga') => {
    setPortfolioFilter(filter);
    setCurrentPage(1);
  };

  const handlePageChange = (direction: 'prev' | 'next') => {
    if (direction === 'prev' && currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    } else if (direction === 'next' && currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const getTitle = (item: PortfolioItem) => {
    if (lang === 'ru') return item.titleRu;
    if (lang === 'en') return item.titleEn;
    return item.titleUz;
  };

  const getProblem = (item: PortfolioItem) => {
    if (lang === 'ru') return item.problemRu;
    if (lang === 'en') return item.problemEn;
    return item.problemUz;
  };

  const getSolution = (item: PortfolioItem) => {
    if (lang === 'ru') return item.solutionRu;
    if (lang === 'en') return item.solutionEn;
    return item.solutionUz;
  };

  const getTime = (item: PortfolioItem) => {
    if (lang === 'ru') return item.timeRu;
    if (lang === 'en') return item.timeEn;
    return item.timeUz;
  };

  return (
    <section id="portfolio" className="section-padding" style={{ borderBottom: 'var(--border-thick)', background: '#ffffff' }}>
      <div className="container">
        <div className="section-title-wrap">
          <div>
            <span className="section-tag">{t('portfolio.tag')}</span>
            <h2 className="section-title">{t('portfolio.title')}</h2>
          </div>
          <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
            {t('portfolio.countShown')} {paginatedPortfolio.length} {t('portfolio.countOf')} {filteredPortfolio.length}
          </div>
        </div>

        {/* FILTER TABS */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '32px' }}>
          {[
            { id: 'all', label: t('portfolio.tabAll') },
            { id: 'laptop', label: t('portfolio.tabLaptop') },
            { id: 'pc', label: t('portfolio.tabPc') },
            { id: 'console', label: t('portfolio.tabConsole') },
            { id: 'printer', label: t('portfolio.tabPrinter') },
            { id: 'bga', label: t('portfolio.tabBga') }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => handleFilterChange(tab.id as any)}
              style={{
                padding: '10px 18px',
                background: portfolioFilter === tab.id ? 'var(--bg-dark)' : '#ffffff',
                color: portfolioFilter === tab.id ? 'var(--bg-accent)' : 'var(--text-main)',
                border: 'var(--border-thick)',
                boxShadow: portfolioFilter === tab.id ? 'none' : 'var(--shadow-hard)',
                cursor: 'pointer',
                fontWeight: 800,
                fontSize: '13px'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* PORTFOLIO GRID WITH GSAP ANIMATION */}
        <div ref={gridRef} className="grid-3" style={{ marginBottom: '32px' }}>
          {paginatedPortfolio.map(item => (
            <div key={item.id} className="brutal-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span className="brutal-badge">{item.code}</span>
                  <span className="brutal-badge brutal-badge-yellow">{item.device} ({item.year})</span>
                </div>

                <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '14px', lineHeight: '1.2' }}>
                  {getTitle(item)}
                </h3>

                <div style={{ background: 'var(--bg-primary)', padding: '12px', border: 'var(--border-thin)', marginBottom: '12px' }}>
                  <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--bg-danger)', textTransform: 'uppercase' }}>
                    {t('portfolio.lblProblem')}
                  </div>
                  <div style={{ fontSize: '13px', marginTop: '2px', color: 'var(--text-main)' }}>
                    {getProblem(item)}
                  </div>
                </div>

                <div style={{ background: '#f0fff0', padding: '12px', border: 'var(--border-thin)', marginBottom: '16px' }}>
                  <div style={{ fontSize: '11px', fontWeight: 800, color: '#008000', textTransform: 'uppercase' }}>
                    {t('portfolio.lblSolution')}
                  </div>
                  <div style={{ fontSize: '13px', marginTop: '2px', color: 'var(--text-main)' }}>
                    {getSolution(item)}
                  </div>
                </div>
              </div>

              <div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderTop: 'var(--border-thin)',
                  paddingTop: '12px',
                  marginBottom: '14px'
                }}>
                  <div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{t('portfolio.lblTime')}</div>
                    <div style={{ fontWeight: 800, fontSize: '14px' }}>{getTime(item)}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{t('portfolio.lblPrice')}</div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: 700, color: 'var(--text-main)' }}>
                      {formatUzs(item.priceUzs)}
                    </div>
                  </div>
                </div>

                <button 
                  className="brutal-btn brutal-btn-dark"
                  onClick={() => onSelectPortfolio(item)}
                  style={{ width: '100%', fontSize: '14px', padding: '10px' }}
                >
                  <Search size={16} />
                  {t('portfolio.btnDetails')}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ARROW-ONLY PAGINATION CONTROLS */}
        {totalPages > 1 && (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '10px',
            marginTop: '16px'
          }}>
            <button
              onClick={() => handlePageChange('prev')}
              disabled={currentPage === 1}
              aria-label="Previous Page"
              style={{
                padding: '10px 14px',
                background: currentPage === 1 ? '#e0e0e0' : 'var(--bg-accent)',
                color: currentPage === 1 ? '#999999' : '#0f0f11',
                border: 'var(--border-thick)',
                boxShadow: currentPage === 1 ? 'none' : '3px 3px 0px #0f0f11',
                cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <ArrowLeft size={20} />
            </button>

            <div style={{
              background: 'var(--bg-dark)',
              color: 'var(--bg-accent)',
              border: 'var(--border-thick)',
              padding: '8px 16px',
              fontFamily: 'var(--font-heading)',
              fontWeight: 900,
              fontSize: '16px',
              letterSpacing: '1px',
              whiteSpace: 'nowrap'
            }}>
              [ {currentPage} ]
            </div>

            <button
              onClick={() => handlePageChange('next')}
              disabled={currentPage === totalPages}
              aria-label="Next Page"
              style={{
                padding: '10px 14px',
                background: currentPage === totalPages ? '#e0e0e0' : 'var(--bg-accent)',
                color: currentPage === totalPages ? '#999999' : '#0f0f11',
                border: 'var(--border-thick)',
                boxShadow: currentPage === totalPages ? 'none' : '3px 3px 0px #0f0f11',
                cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

