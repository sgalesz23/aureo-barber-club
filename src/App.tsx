import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AmbientMesh } from './components/AmbientMesh';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { BarbersSection } from './components/BarbersSection';
import { LookbookSection } from './components/LookbookSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import type { BarberItem, ServiceItem } from './data/aureoData';

export function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<ServiceItem | null>(null);
  const [preselectedBarber, setPreselectedBarber] = useState<BarberItem | null>(null);

  const openGeneralBooking = () => {
    setPreselectedService(null);
    setPreselectedBarber(null);
    setBookingOpen(true);
  };

  const openWithService = (service: ServiceItem) => {
    setPreselectedService(service);
    setPreselectedBarber(null);
    setBookingOpen(true);
  };

  const openWithBarber = (barber: BarberItem) => {
    setPreselectedService(null);
    setPreselectedBarber(barber);
    setBookingOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0B1914] text-[#FAF8F5]">
        <ScrollProgress />
        <AmbientMesh />
        <Navbar onOpenBooking={openGeneralBooking} />

        <main className="relative z-10">
          <Hero onOpenBooking={openGeneralBooking} />
          <ServicesSection onBookService={openWithService} />
          <BarbersSection onBookBarber={openWithBarber} />
          <LookbookSection />
        </main>

        <Footer />

        <BookingModal
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          initialService={preselectedService}
          initialBarber={preselectedBarber}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
