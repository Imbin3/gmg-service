import { useState } from 'react';
import type { PortfolioItem } from './data/mockData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AdvantagesStrip } from './components/AdvantagesStrip';
import { PortfolioSection } from './components/PortfolioSection';
import { PricesSection } from './components/PricesSection';
import { ReviewsSection } from './components/ReviewsSection';
import { AboutSection } from './components/AboutSection';
import { LeadFormSection } from './components/LeadFormSection';
import { Footer } from './components/Footer';
import { ToastNotification, BookingModal, PortfolioModal } from './components/Modals';

export default function App() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingTitle, setBookingTitle] = useState('TEXNIKANI DIAGNOSTIKAGA TOPSHIRISH');
  const [selectedPortfolio, setSelectedPortfolio] = useState<PortfolioItem | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleOpenBooking = (title: string) => {
    setBookingTitle(title);
    setIsBookingOpen(true);
  };

  return (
    <div style={{ position: 'relative', overflowX: 'hidden' }}>
      <ToastNotification 
        message={toastMessage} 
        onClose={() => setToastMessage(null)} 
      />

      <Header onOpenModal={handleOpenBooking} />

      <main id="main-content">
        <HeroSection onShowToast={showToast} />
        <AdvantagesStrip />
        <PortfolioSection onSelectPortfolio={setSelectedPortfolio} />
        <PricesSection onOpenModal={handleOpenBooking} />
        <ReviewsSection onShowToast={showToast} />
        <AboutSection />
        <LeadFormSection onShowToast={showToast} />
      </main>

      <Footer />

      <BookingModal 
        isOpen={isBookingOpen} 
        title={bookingTitle} 
        onClose={() => setIsBookingOpen(false)} 
        onShowToast={showToast} 
      />

      <PortfolioModal 
        item={selectedPortfolio} 
        onClose={() => setSelectedPortfolio(null)} 
        onOpenBooking={handleOpenBooking} 
      />
    </div>
  );
}
