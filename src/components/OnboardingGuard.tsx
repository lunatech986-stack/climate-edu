import { Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

export function OnboardingGuard({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  if (user && !user.onboardingComplete) return <Navigate to="/onboarding" replace />;
  return <>{children}</>;
}
