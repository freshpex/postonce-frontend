import { useState, useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useAuth } from './hooks/useAuth';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { OnboardingFlow } from './pages/OnboardingFlow';
import { Dashboard } from './pages/Dashboard';

function App() {
  const { user, loading, isAuthenticated } = useAuth();
  const [showAuth, setShowAuth] = useState(false);
  const [needsOnboarding, setNeedsOnboarding] = useState(false);

  useEffect(() => {
    if (user && !user.onboarding_completed) {
      setNeedsOnboarding(true);
    } else if (user && user.onboarding_completed) {
      setNeedsOnboarding(false);
    }
  }, [user]);

  useEffect(() => {
    if (isAuthenticated) {
      setShowAuth(false);
    }
  }, [isAuthenticated]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-postonce-1 to-postonce-10">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading PostOnce...</p>
        </div>
      </div>
    );
  }

  // Authenticated but needs onboarding
  if (isAuthenticated && needsOnboarding) {
    return (
      <>
        <OnboardingFlow onComplete={() => setNeedsOnboarding(false)} />
        <ToastContainer position="top-right" autoClose={3000} />
      </>
    );
  }

  // Authenticated and onboarded - show dashboard
  if (isAuthenticated) {
    return (
      <>
        <Dashboard />
        <ToastContainer position="top-right" autoClose={3000} />
      </>
    );
  }

  // Not authenticated - show landing or auth
  if (showAuth) {
    return (
      <>
        <AuthPage onSuccess={() => {
          // After successful auth, reset showAuth to let useEffect handle routing
          setShowAuth(false);
        }} />
        <ToastContainer position="top-right" autoClose={3000} />
      </>
    );
  }
  
  return (
    <>
      <LandingPage onGetStarted={() => setShowAuth(true)} />
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;
