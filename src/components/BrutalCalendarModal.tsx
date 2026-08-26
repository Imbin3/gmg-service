import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, Calendar as CalendarIcon, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface BrutalCalendarModalProps {
  isOpen: boolean;
  selectedDate: string;
  selectedTime: string;
  onClose: () => void;
  onSelectDateTime: (dateStr: string, timeStr: string) => void;
}

const TIME_SLOTS = [
  '09:00', '10:30', '12:00', '14:00', '15:30', '17:00', '18:30', '20:00'
];

export const BrutalCalendarModal: React.FC<BrutalCalendarModalProps> = ({
  isOpen,
  selectedDate,
  selectedTime,
  onClose,
  onSelectDateTime
}) => {
  const { i18n } = useTranslation();
  const lang = (i18n.language || 'uz').substring(0, 2);

  const now = new Date();
  const [currentYear, setCurrentYear] = useState(now.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(now.getMonth());

  const [activeDay, setActiveDay] = useState<number | null>(() => {
    if (selectedDate) {
      const parts = selectedDate.split('-');
      if (parts.length === 3) return parseInt(parts[2], 10);
    }
    return now.getDate();
  });

  const [activeTime, setActiveTime] = useState<string>(selectedTime || '10:30');

  if (!isOpen) return null;

  const monthNamesUz = [
    'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 
    'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'
  ];

  const monthNamesRu = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ];

  const monthNamesEn = [
    'January', 'February', 'March', 'April', 'May', 'June', 
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const getMonthName = (m: number) => {
    if (lang === 'ru') return monthNamesRu[m];
    if (lang === 'en') return monthNamesEn[m];
    return monthNamesUz[m];
  };

  const daysOfWeek = lang === 'ru' 
    ? ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС']
    : lang === 'en'
    ? ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
    : ['DU', 'SE', 'CH', 'PA', 'JU', 'SH', 'YA'];

  // Days count in current month
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  
  // First day of month (0 = Sun, 1 = Mon...)
  let firstDayIndex = new Date(currentYear, currentMonth, 1).getDay() - 1;
  if (firstDayIndex < 0) firstDayIndex = 6;

  // Check month bounds (min: current month, max: 12 months ahead)
  const isMinMonth = currentYear === now.getFullYear() && currentMonth === now.getMonth();
  
  const maxDate = new Date(now.getFullYear(), now.getMonth() + 12, 1);
  const isMaxMonth = currentYear === maxDate.getFullYear() && currentMonth === maxDate.getMonth();

  const handlePrevMonth = () => {
    if (isMinMonth) return;
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (isMaxMonth) return;
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleConfirm = () => {
    if (!activeDay) return;
    const formattedMonth = String(currentMonth + 1).padStart(2, '0');
    const formattedDay = String(activeDay).padStart(2, '0');
    const fullDateStr = `${currentYear}-${formattedMonth}-${formattedDay}`;
    onSelectDateTime(fullDateStr, activeTime);
    onClose();
  };

  const isPastDay = (day: number) => {
    const checkDate = new Date(currentYear, currentMonth, day);
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return checkDate < today;
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.82)',
      zIndex: 999999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div className="brutal-card" style={{
        maxWidth: '540px',
        width: '100%',
        background: '#ffffff',
        borderWidth: '4px',
        boxShadow: 'var(--shadow-hard-lg)'
      }}>
        
        {/* HEADER */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'var(--bg-dark)',
          color: 'var(--bg-accent)',
          padding: '14px 18px',
          margin: '-24px -24px 20px -24px',
          borderBottom: 'var(--border-thick)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <CalendarIcon size={20} />
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: 800 }}>
              [ {lang === 'ru' ? 'ВЫБОР ДАТЫ И ВРЕМЕНИ' : lang === 'en' ? 'SELECT DATE & TIME' : 'SANA VA VAQTNI TANLASH'} ]
            </span>
          </div>
          <button 
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: '#ffffff', cursor: 'pointer' }}
          >
            <X size={24} />
          </button>
        </div>

        {/* MONTH / YEAR NAVIGATOR */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'var(--bg-primary)',
          padding: '10px 14px',
          border: 'var(--border-thick)',
          marginBottom: '20px'
        }}>
          <button 
            type="button"
            onClick={handlePrevMonth}
            disabled={isMinMonth}
            className="brutal-btn"
            style={{ 
              padding: '8px 12px',
              opacity: isMinMonth ? 0.35 : 1,
              cursor: isMinMonth ? 'not-allowed' : 'pointer'
            }}
            aria-label="Previous Month"
          >
            <ChevronLeft size={18} />
          </button>

          <div style={{ 
            fontFamily: 'var(--font-heading)', 
            fontSize: '19px', 
            fontWeight: 900,
            whiteSpace: 'nowrap',
            textAlign: 'center'
          }}>
            {getMonthName(currentMonth).toUpperCase()} {currentYear}
          </div>

          <button 
            type="button"
            onClick={handleNextMonth}
            disabled={isMaxMonth}
            className="brutal-btn"
            style={{ 
              padding: '8px 12px',
              opacity: isMaxMonth ? 0.35 : 1,
              cursor: isMaxMonth ? 'not-allowed' : 'pointer'
            }}
            aria-label="Next Month"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* DAYS OF WEEK GRID HEADER */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: '6px',
          marginBottom: '10px',
          textAlign: 'center'
        }}>
          {daysOfWeek.map((dayName, i) => (
            <div 
              key={i} 
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                fontWeight: 900,
                color: i >= 5 ? 'var(--bg-danger)' : 'var(--text-main)',
                background: '#e8e8e3',
                padding: '6px 0',
                border: 'var(--border-thin)'
              }}
            >
              {dayName}
            </div>
          ))}
        </div>

        {/* CALENDAR DAYS GRID */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: '6px',
          marginBottom: '24px'
        }}>
          {/* Empty cells before month start */}
          {[...Array(firstDayIndex)].map((_, i) => (
            <div key={`empty-${i}`} style={{ opacity: 0.2, border: '1px dashed #ccc', height: '42px' }} />
          ))}

          {/* Days of month */}
          {[...Array(daysInMonth)].map((_, i) => {
            const dayNum = i + 1;
            const isSelected = activeDay === dayNum;
            const disabled = isPastDay(dayNum);

            return (
              <button
                key={dayNum}
                type="button"
                disabled={disabled}
                onClick={() => setActiveDay(dayNum)}
                style={{
                  height: '42px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: isSelected 
                    ? 'var(--bg-accent)' 
                    : disabled 
                    ? '#f0f0ed' 
                    : '#ffffff',
                  color: disabled ? '#aaaaaa' : 'var(--text-main)',
                  border: isSelected ? '3px solid #0f0f11' : 'var(--border-thin)',
                  boxShadow: isSelected ? '3px 3px 0px #0f0f11' : 'none',
                  fontWeight: 900,
                  fontSize: '14px',
                  cursor: disabled ? 'not-allowed' : 'pointer',
                  transform: isSelected ? 'scale(1.05)' : 'none',
                  transition: 'all 0.1s ease'
                }}
              >
                {dayNum}
              </button>
            );
          })}
        </div>

        {/* TIME SLOTS SELECTOR */}
        <div style={{ borderTop: 'var(--border-thick)', paddingTop: '16px', marginBottom: '24px' }}>
          <div style={{
            fontSize: '12px',
            fontWeight: 800,
            marginBottom: '10px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <Clock size={16} />
            {lang === 'ru' ? 'СВОБОДНЫЕ СЛОТЫ ВРЕМЕНИ:' : lang === 'en' ? 'AVAILABLE TIME SLOTS:' : 'BO\'SH VAQT SLOTLARI:'}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
            {TIME_SLOTS.map((timeStr) => {
              const isTimeSelected = activeTime === timeStr;
              return (
                <button
                  key={timeStr}
                  type="button"
                  onClick={() => setActiveTime(timeStr)}
                  style={{
                    padding: '8px 4px',
                    background: isTimeSelected ? 'var(--bg-dark)' : '#ffffff',
                    color: isTimeSelected ? 'var(--bg-accent)' : 'var(--text-main)',
                    border: 'var(--border-thick)',
                    boxShadow: isTimeSelected ? '3px 3px 0px #0f0f11' : 'none',
                    fontWeight: 800,
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  {timeStr}
                </button>
              );
            })}
          </div>
        </div>

        {/* CONFIRM BUTTON */}
        <button
          type="button"
          className="brutal-btn"
          onClick={handleConfirm}
          style={{ width: '100%', fontSize: '15px' }}
        >
          [✓] {lang === 'ru' ? 'ПОДТВЕРДИТЬ ВЫБОР ДАТЫ И ВРЕМЕНИ' : lang === 'en' ? 'CONFIRM DATE & TIME' : 'SANA VA VAQTNI TASDIQLASH'}
        </button>

      </div>
    </div>
  );
};
