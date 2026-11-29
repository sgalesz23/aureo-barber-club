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
import { AdminDashboard } from './components/AdminDashboard';
import type { BarberItem, ServiceItem } from './data/grStudiosData';

export function App() {
  const [adminView, setAdminView] = useState(false);
  const [preselectedService, setPreselectedService] = useState<ServiceItem | null>(null);
  const [preselectedBarber, setPreselectedBarber] = useState<BarberItem | null>(null);
  const [selectionVersion, setSelectionVersion] = useState(0);

  const scrollToCalendar = (opts?: { service?: ServiceItem; barber?: BarberItem }) => {
    if (opts?.service) setPreselectedService(opts.service);
    if (opts?.barber) setPreselectedBarber(opts.barber);
    if (opts?.service || opts?.barber) {
      setSelectionVersion((v) => v + 1);
    }

    if (adminView) {
      setAdminView(false);
      setTimeout(() => {
        document.getElementById('reservar')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById('reservar')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <BookingProvider>
        <div className="relative min-h-screen bg-[#070707] text-[#FFFFFF]">
          <ScrollProgress />
          <AmbientMesh />

          {adminView ? (
            <AdminDashboard
              onBackToSite={() => setAdminView(false)}
              onOpenNewBooking={() => scrollToCalendar()}
            />
          ) : (
            <>
              <Navbar
                onOpenBooking={() => scrollToCalendar()}
                onOpenAdmin={() => setAdminView(true)}
              />

              <main className="relative z-10">
                <Hero onOpenBooking={() => scrollToCalendar()} />
                <ExperienceAndBarbersSection
                  onBookBarber={(barber) => scrollToCalendar({ barber })}
                />
                <PackagesSection
                  onBookService={(service) => scrollToCalendar({ service })}
                />
                <ServicesSection
                  onBookService={(service) => scrollToCalendar({ service })}
                />
                <LookbookSection />
                <LiveBookingSection
                  preselectedService={preselectedService}
                  preselectedBarber={preselectedBarber}
                  selectionVersion={selectionVersion}
                />
                <ReviewsSection />
                <LocationSection />
              </main>

              <Footer
                onOpenBooking={() => scrollToCalendar()}
                onOpenAdmin={() => setAdminView(true)}
              />
            </>
          )}
        </div>
      </BookingProvider>
    </MotionConfig>
  );
}

export default App;
