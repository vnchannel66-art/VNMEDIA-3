import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { LightboxModal } from './components/LightboxModal';
import { VideoModal } from './components/VideoModal';
import { YouTubeSection } from './components/YouTubeSection';
import { InstagramSection } from './components/InstagramSection';
import { ContactSection } from './components/ContactSection';
import { AdminDashboard } from './components/AdminDashboard';
import { BookingModal } from './components/BookingModal';
import { DigitalTicket } from './components/DigitalTicket';
import { TicketVerificationView } from './components/TicketVerificationView';
import { GoogleSignInModal } from './components/GoogleSignInModal';
import { MyAccountModal } from './components/MyAccountModal';
import { HappySmileSuccessScreen } from './components/HappySmileSuccessScreen';
import { TransactionStatusModal } from './components/TransactionStatusModal';
import { AdminPortalPage } from './components/AdminPortalPage';
import { Footer } from './components/Footer';
import { ThumbnailItem, AIVideoItem, Booking, CustomerUser } from './types';
import { X } from 'lucide-react';
import { THUMBNAIL_ITEMS } from './data/portfolio';

export const App: React.FC = () => {
  // Navigation & Modals
  const [selectedThumbnail, setSelectedThumbnail] = useState<ThumbnailItem | null>(null);
  const [selectedAIVideo, setSelectedAIVideo] = useState<AIVideoItem | null>(null);
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [adminOpen, setAdminOpen] = useState(false);
  const [transactionStatusOpen, setTransactionStatusOpen] = useState(false);
  
  // Customer Google Auth & My Account State
  const [currentUser, setCurrentUser] = useState<CustomerUser | null>(() => {
    try {
      const stored = localStorage.getItem('vn_customer_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [myAccountOpen, setMyAccountOpen] = useState(false);

  // Booking & Ticket State
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingServiceId, setBookingServiceId] = useState<string | undefined>();
  const [confirmedBookingForTicket, setConfirmedBookingForTicket] = useState<Booking | null>(null);
  const [happySmileBooking, setHappySmileBooking] = useState<Booking | null>(null);

  // Dedicated QR Verification Page
  const [verifyToken, setVerifyToken] = useState<string | null>(null);

  // Dedicated Private Admin Portal Route (/admin or /admin-portal or #admin)
  const [isAdminPortal, setIsAdminPortal] = useState<boolean>(() => {
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    return path === '/admin' || path === '/admin-portal' || hash === '#admin' || hash === '#admin-portal';
  });

  useEffect(() => {
    // Check URL parameters for ?verify=TOKEN or path /verify-ticket/TOKEN
    const params = new URLSearchParams(window.location.search);
    const vParam = params.get('verify');
    if (vParam) {
      setVerifyToken(vParam);
      return;
    }

    const path = window.location.pathname;
    const match = path.match(/\/verify-ticket\/([a-zA-Z0-9_-]+)/);
    if (match) {
      setVerifyToken(match[1]);
    }

    // Listen for route changes
    const handleLocationChange = () => {
      const p = window.location.pathname.toLowerCase();
      const h = window.location.hash.toLowerCase();
      setIsAdminPortal(p === '/admin' || p === '/admin-portal' || h === '#admin' || h === '#admin-portal');
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const handleSelectService = (serviceTitle: string) => {
    // Determine corresponding serviceId
    const map: Record<string, string> = {
      'Professional Video Editing': 'video-editing',
      'Video Editing': 'video-editing',
      'Cinematic Video Editing': 'cinematic-editing',
      'YouTube Shorts & Instagram Reels': 'shorts-reels',
      'YouTube Thumbnail Design': 'thumbnail-design',
      'Thumbnail Design': 'thumbnail-design',
      'AI Video Creation': 'ai-video-creation',
      'Promotional Videos': 'promotional-videos',
      'Documentary Editing': 'documentary-editing',
      'Commercial Video Production': 'commercial-production'
    };
    const sId = map[serviceTitle] || 'video-editing';
    setBookingServiceId(sId);
    setBookingOpen(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('vn_customer_token');
    localStorage.removeItem('vn_customer_user');
    setCurrentUser(null);
    setMyAccountOpen(false);
  };

  // If user navigated to the separate private Admin Portal (/admin or /admin-portal)
  if (isAdminPortal) {
    return (
      <AdminPortalPage
        onBackToSite={() => {
          window.history.pushState({}, '', '/');
          setIsAdminPortal(false);
        }}
      />
    );
  }

  // If user scanned ticket QR code or entered verification URL, show Dedicated Verification Page
  if (verifyToken) {
    return (
      <TicketVerificationView
        token={verifyToken}
        onBackHome={() => {
          window.history.pushState({}, '', '/');
          setVerifyToken(null);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-[#252522] flex flex-col relative font-sans selection:bg-[#C5A059] selection:text-white">
      
      {/* Navigation Header */}
      <Navbar
        onOpenAdmin={() => {
          window.history.pushState({}, '', '/admin');
          setIsAdminPortal(true);
        }}
        onOpenBooking={() => {
          setBookingServiceId(undefined);
          setBookingOpen(true);
        }}
        onOpenTransactionStatus={() => setTransactionStatusOpen(true)}
        currentUser={currentUser}
        onOpenLogin={() => setLoginModalOpen(true)}
        onOpenMyAccount={() => setMyAccountOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero
          onOpenBooking={() => setBookingOpen(true)}
          onSelectThumbnail={(item) => setSelectedThumbnail(item)}
          onSelectAIVideo={(item) => setSelectedAIVideo(item)}
        />
        <About />
        <Services onSelectService={handleSelectService} />
        <Portfolio
          onSelectThumbnail={(item) => setSelectedThumbnail(item)}
          onSelectAIVideo={(item) => setSelectedAIVideo(item)}
        />
        <YouTubeSection />
        <InstagramSection />
        <ContactSection preselectedService={preselectedService} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Contact Button (Requirement #4: Replace AI Assistant with WhatsApp button) */}
      <div className="fixed bottom-6 right-6 z-40">
        <a
          href="https://wa.me/919346655739?text=Hi%20VN%20MEDIA%2C%20I%20would%20like%20to%20inquire%20about%20a%20project."
          target="_blank"
          rel="noopener noreferrer"
          className="group relative p-3.5 rounded-full bg-[#25D366] text-white shadow-xl hover:bg-[#20ba5a] transition-all transform hover:scale-105 flex items-center justify-center border-2 border-white"
          aria-label="Chat on WhatsApp"
          title="Chat with Bhanu Phani Kumar on WhatsApp (+91 9346655739)"
        >
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
          </svg>
        </a>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        item={selectedThumbnail}
        items={THUMBNAIL_ITEMS}
        onClose={() => setSelectedThumbnail(null)}
        onNavigate={(newItem) => setSelectedThumbnail(newItem)}
      />

      {/* Video Modal */}
      <VideoModal
        item={selectedAIVideo}
        onClose={() => setSelectedAIVideo(null)}
      />

      {/* Transaction Status Modal (Requirement #6) */}
      <TransactionStatusModal
        isOpen={transactionStatusOpen}
        onClose={() => setTransactionStatusOpen(false)}
        onViewTicket={(booking) => {
          setConfirmedBookingForTicket(booking);
          setTransactionStatusOpen(false);
        }}
        onViewHappySmile={(booking) => {
          setHappySmileBooking(booking);
          setTransactionStatusOpen(false);
        }}
      />

      {/* Customer Google Sign-In Modal */}
      <GoogleSignInModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSuccess={(user) => {
          setCurrentUser(user);
        }}
      />

      {/* Customer My Account Dashboard */}
      <MyAccountModal
        isOpen={myAccountOpen}
        user={currentUser}
        onClose={() => setMyAccountOpen(false)}
        onLogout={handleLogout}
        onViewTicket={(booking) => setConfirmedBookingForTicket(booking)}
        onViewHappySmile={(booking) => setHappySmileBooking(booking)}
      />

      {/* Standalone Happy Smile Payment Success Modal */}
      {happySmileBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-fadeIn">
          <div className="relative max-w-xl w-full">
            <button
              onClick={() => setHappySmileBooking(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/70 hover:bg-white text-[#77746D] hover:text-[#0B192C] transition-colors"
            >
              <X size={20} />
            </button>
            <HappySmileSuccessScreen
              booking={happySmileBooking}
              onViewTicket={(b) => {
                setConfirmedBookingForTicket(b);
                setHappySmileBooking(null);
              }}
              onClose={() => setHappySmileBooking(null)}
            />
          </div>
        </div>
      )}

      {/* Admin Dashboard */}
      <AdminDashboard
        isOpen={adminOpen}
        currentUser={currentUser}
        onClose={() => setAdminOpen(false)}
        onViewTicket={(booking) => setConfirmedBookingForTicket(booking)}
      />

      {/* Studio Booking Modal */}
      <BookingModal
        isOpen={bookingOpen}
        initialServiceId={bookingServiceId}
        currentUser={currentUser}
        onClose={() => setBookingOpen(false)}
        onBookingConfirmed={(booking) => {
          setConfirmedBookingForTicket(booking);
        }}
        onViewTicket={(booking) => {
          setConfirmedBookingForTicket(booking);
        }}
      />

      {/* Digital Ticket Modal */}
      <DigitalTicket
        booking={confirmedBookingForTicket}
        onClose={() => setConfirmedBookingForTicket(null)}
      />

    </div>
  );
};

export default App;
