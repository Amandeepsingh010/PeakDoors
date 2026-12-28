import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import TopHeaderBar from './components/TopHeaderBar';
import StickyNavbar from './components/StickyNavbar';
import MainFooter from './components/MainFooter';
import SubFooter from './components/SubFooter';
import { PhoneCall } from 'lucide-react';
import { AuthProvider } from './context/AuthContext';
import { SiteSettingsProvider, useSiteSettings, toTelHref } from './context/SiteSettingsContext';

// Core Pages
import Home from './pages/Home';
import AboutUsPage from './pages/AboutUsPage';
import SuppliersPage from './pages/SuppliersPage';
import ContactUsPage from './pages/ContactUsPage';
import ReviewsPage from './pages/ReviewsPage';

// Auth Pages
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ProfilePage from './pages/ProfilePage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import OwnerSignupPage from './pages/OwnerSignupPage';

// Installation Pages (Folder: /installation/)
import GlassDoorInstallation from './pages/installation/GlassDoorInstallation';
import TraditionalDoors from './pages/installation/TraditionalDoors';
import CarriageHouseDoors from './pages/installation/CarriageHouseDoors';
import ModernContemporaryDoors from './pages/installation/ModernContemporaryDoors';
import SectionalOverheadDoors from './pages/installation/SectionalOverheadDoors';
import RollingSteelDoors from './pages/installation/RollingSteelDoors';
import FireRatedDoors from './pages/installation/FireRatedDoors';

// Services & Repair Pages (Folder: /services/)
import GarageDoorRepair from './pages/services/GarageDoorRepair';
import CableReplacement from './pages/services/CableReplacement';
import SpringReplacement from './pages/services/SpringReplacement';
import PanelReplacement from './pages/services/PanelReplacement';
import EmergencyRepair from './pages/services/EmergencyRepair';

function FloatingCallButton() {
  const { settings } = useSiteSettings();
  return (
    <div className="fixed bottom-5 right-5 z-40 sm:hidden">
      <a
        href={toTelHref(settings.emergencyPhone)}
        aria-label="Call Peakdoors 24/7 Emergency Line"
        className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-bold px-4 py-3 rounded-full shadow-2xl active:scale-95 transition-all border-2 border-white"
      >
        <PhoneCall className="w-5 h-5 animate-pulse" />
        <span className="text-xs">Call 24/7</span>
      </a>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <SiteSettingsProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased">
          {/* Persistent 1. Top Header Bar */}
          <TopHeaderBar />

          {/* Persistent 2. Sticky Navbar with In-Tab Links */}
          <StickyNavbar />

          {/* Dynamic Route Content (Replaces body content while preserving Header/Footer) */}
          <main className="flex-grow">
            <Routes>
              {/* Main Pages */}
              <Route path="/" element={<Home />} />
              <Route path="/about-us" element={<AboutUsPage />} />
              <Route path="/suppliers" element={<SuppliersPage />} />
              <Route path="/contact-us" element={<ContactUsPage />} />
              <Route path="/reviews" element={<ReviewsPage />} />

              {/* Auth Pages */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/owner/signup" element={<OwnerSignupPage />} />
              <Route path="/owner/dashboard" element={<AdminDashboardPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/admin/reviews" element={<AdminDashboardPage />} />

              {/* Installation Pages */}
              <Route path="/installation/glass-doors" element={<GlassDoorInstallation />} />
              <Route path="/installation/traditional" element={<TraditionalDoors />} />
              <Route path="/installation/carriage-house" element={<CarriageHouseDoors />} />
              <Route path="/installation/modern" element={<ModernContemporaryDoors />} />
              <Route path="/installation/sectional-overhead" element={<SectionalOverheadDoors />} />
              <Route path="/installation/rolling-steel" element={<RollingSteelDoors />} />
              <Route path="/installation/fire-rated" element={<FireRatedDoors />} />

              {/* Services & Repair Pages */}
              <Route path="/services/garage-door-repair" element={<GarageDoorRepair />} />
              <Route path="/services/cable-replacement" element={<CableReplacement />} />
              <Route path="/services/spring-replacement" element={<SpringReplacement />} />
              <Route path="/services/panel-replacement" element={<PanelReplacement />} />
              <Route path="/services/emergency-repair" element={<EmergencyRepair />} />

              {/* Fallback to Home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* Persistent 3. Main Footer */}
          <MainFooter />

          {/* Persistent 4. Sub-footer */}
          <SubFooter />

          {/* Floating 24/7 Call Button for Mobile Experience */}
          <FloatingCallButton />
        </div>
      </Router>
      </SiteSettingsProvider>
    </AuthProvider>
  );
}

export default App;
