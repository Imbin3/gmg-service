import React, { useEffect, useRef } from 'react';
import { X, Check } from 'lucide-react';
import { gsap } from 'gsap';

export interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectModalProps {
  isOpen: boolean;
  title: string;
  options: SelectOption[];
  selectedValue: string;
  onClose: () => void;
  onSelect: (value: string) => void;
}

export const CustomSelectModal: React.FC<CustomSelectModalProps> = ({
  isOpen,
  title,
  options,
  selectedValue,
  onClose,
  onSelect
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      gsap.fromTo(
        modalRef.current,
        { opacity: 0, scale: 0.9, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.25, ease: 'power2.out' }
      );
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(15, 15, 17, 0.75)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        zIndex: 999999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="brutal-card"
        style={{
          maxWidth: '460px',
          width: '100%',
          maxHeight: '85vh',
          background: '#ffffff',
          borderWidth: '4px',
          display: 'flex',
          flexDirection: 'column',
          padding: 0,
          overflow: 'hidden'
        }}
      >
        {/* HEADER */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'var(--bg-dark)',
          color: 'var(--bg-accent)',
          padding: '14px 18px',
          borderBottom: 'var(--border-thick)'
        }}>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: 800, letterSpacing: '0.5px' }}>
            [ {title} ]
          </span>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#ffffff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <X size={22} />
          </button>
        </div>

        {/* OPTIONS LIST */}
        <div style={{
          overflowY: 'auto',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}>
          {options.map((opt) => {
            const isSelected = opt.value === selectedValue;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onSelect(opt.value);
                  onClose();
                }}
                style={{
                  padding: '14px 16px',
                  background: isSelected ? 'var(--bg-accent)' : '#ffffff',
                  color: 'var(--text-main)',
                  border: 'var(--border-thick)',
                  boxShadow: isSelected ? 'none' : '3px 3px 0px #0f0f11',
                  fontWeight: 800,
                  fontSize: '13.5px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  transition: 'all 0.1s ease'
                }}
              >
                <span>{opt.label}</span>
                {isSelected && <Check size={18} style={{ flexShrink: 0 }} />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
