import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { BookingProvider } from './context/BookingContext';
import { AmbientMesh } from './components/AmbientMesh';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExperienceAndBarbersSection } from './components/ExperienceAndBarbersSection';
import { PackagesSection } from './components/PackagesSection';
import { ServicesSection } from './components/ServicesSection';
import { LookbookSection } from './components/LookbookSection';
import { LiveBookingSection } from './components/LiveBookingSection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { AdminDashboard } from './components/AdminDashboard';
import type { BarberItem, ServiceItem } from './data/aureoData';

export function App() {
  const [adminView, setAdminView] = useState(false);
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
                <ExperienceAndBarbersSection onBookBarber={openWithBarber} />
                <PackagesSection onBookService={openWithService} />
                <ServicesSection onBookService={openWithService} />
                <LookbookSection />
                <LiveBookingSection />
                <ReviewsSection />
                <LocationSection />
              </main>

              <Footer
                onOpenBooking={openGeneralBooking}
                onOpenAdmin={() => setAdminView(true)}
              />
            </>
          )}

          <BookingModal
            isOpen={bookingOpen}
            onClose={() => setBookingOpen(false)}
            initialService={preselectedService}
            initialBarber={preselectedBarber}
          />
        </div>
      </BookingProvider>
    </MotionConfig>
  );
}

export default App;
