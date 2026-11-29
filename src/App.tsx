import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { BookingProvider } from './context/BookingContext';
import { AmbientMesh } from './components/AmbientMesh';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { BarbersSection } from './components/BarbersSection';
import { LiveCalendarSection } from './components/LiveCalendarSection';
import { LookbookSection } from './components/LookbookSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { AdminDashboard } from './components/AdminDashboard';
import type { BarberItem, ServiceItem } from './data/aureoData';

export function App() {
  const [adminView, setAdminView] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<ServiceItem | null>(null);
  const [preselectedBarber, setPreselectedBarber] = useState<BarberItem | null>(null);
  const [preselectedDate, setPreselectedDate] = useState<string | null>(null);
  const [preselectedSlot, setPreselectedSlot] = useState<string | null>(null);

  const openGeneralBooking = () => {
    setPreselectedService(null);
    setPreselectedBarber(null);
    setPreselectedDate(null);
    setPreselectedSlot(null);
    setBookingOpen(true);
  };

  const openWithService = (service: ServiceItem) => {
    setPreselectedService(service);
    setPreselectedBarber(null);
    setPreselectedDate(null);
    setPreselectedSlot(null);
    setBookingOpen(true);
  };

  const openWithBarber = (barber: BarberItem) => {
    setPreselectedService(null);
    setPreselectedBarber(barber);
    setPreselectedDate(null);
    setPreselectedSlot(null);
    setBookingOpen(true);
  };

  const openFromCalendar = (payload: {
    service: ServiceItem;
    barber: BarberItem;
    dateIso: string;
    timeSlot: string;
  }) => {
    setPreselectedService(payload.service);
    setPreselectedBarber(payload.barber);
    setPreselectedDate(payload.dateIso);
    setPreselectedSlot(payload.timeSlot);
    setBookingOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <BookingProvider>
        <div className="relative min-h-screen bg-[#0B1914] text-[#FAF8F5]">
          <ScrollProgress />
          <AmbientMesh />

          {adminView ? (
            <AdminDashboard
              onBackToSite={() => setAdminView(false)}
              onOpenNewBooking={openGeneralBooking}
            />
          ) : (
            <>
              <Navbar
                onOpenBooking={openGeneralBooking}
                onOpenAdmin={() => setAdminView(true)}
              />

              <main className="relative z-10">
                <Hero onOpenBooking={openGeneralBooking} />
                <ServicesSection onBookService={openWithService} />
                <BarbersSection onBookBarber={openWithBarber} />
                <LiveCalendarSection onSelectSlotToBook={openFromCalendar} />
                <LookbookSection />
              </main>

              <Footer />
            </>
          )}

          <BookingModal
            isOpen={bookingOpen}
            onClose={() => setBookingOpen(false)}
            initialService={preselectedService}
            initialBarber={preselectedBarber}
            initialDateIso={preselectedDate}
            initialTimeSlot={preselectedSlot}
          />
        </div>
      </BookingProvider>
    </MotionConfig>
  );
}

export default App;
