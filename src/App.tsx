import { useState } from 'react';
import { MotionConfig } from 'motion/react';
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
      <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F7]">
        <Navbar onOpenBooking={openGeneralBooking} />

        <main>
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
