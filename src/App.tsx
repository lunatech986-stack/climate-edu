import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { AppLayout } from "@/components/AppLayout";
import Home from "./pages/Home";
import Missions from "./pages/Missions";
import Impact from "./pages/Impact";
import Ranking from "./pages/Ranking";
import Community from "./pages/Community";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Onboarding from "./pages/Onboarding";
import OnboardingStudent from "./pages/OnboardingStudent";
import OnboardingTeacher from "./pages/OnboardingTeacher";
import Teacher from "./pages/Teacher";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <LanguageProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<AppLayout />}>
                <Route index element={<Home />} />
                <Route path="missions" element={<Missions />} />
                <Route path="impact" element={<Impact />} />
                <Route path="ranking" element={<Ranking />} />
                <Route path="community" element={<Community />} />
                <Route path="settings" element={<Settings />} />
                <Route path="teacher" element={<Teacher />} />
              </Route>
              <Route path="/login" element={<Login />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/onboarding/student" element={<OnboardingStudent />} />
              <Route path="/onboarding/teacher" element={<OnboardingTeacher />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
