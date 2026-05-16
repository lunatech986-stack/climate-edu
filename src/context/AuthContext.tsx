import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  name: string;
  email: string;
  school: string;
  avatar: string;
  userType?: 'student' | 'teacher' | 'other';
  onboardingComplete?: boolean;
  classId?: string | null;
  className?: string | null;
  teacherData?: {
    className?: string;
    grade?: string;
    subject?: string;
    hasCreatedClass?: boolean;
  };
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, school: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginWithApple: () => Promise<void>;
  logout: () => void;
  completeOnboarding: (userType: 'student' | 'teacher' | 'other', data?: any) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('climateEduUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (email: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const mockUser: User = {
      name: 'Estudante',
      email,
      school: 'Escola Verde',
      avatar: '😊',
      onboardingComplete: false,
    };
    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem('climateEduUser', JSON.stringify(mockUser));
  };

  const signup = async (name: string, email: string, password: string, school: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const mockUser: User = { name, email, school, avatar: '😊', onboardingComplete: false };
    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem('climateEduUser', JSON.stringify(mockUser));
  };

  const loginWithGoogle = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const mockUser: User = {
      name: 'Estudante Google',
      email: 'estudante@gmail.com',
      school: 'Escola Verde',
      avatar: '😊',
      onboardingComplete: false,
    };
    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem('climateEduUser', JSON.stringify(mockUser));
  };

  const loginWithApple = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const mockUser: User = {
      name: 'Estudante Apple',
      email: 'estudante@icloud.com',
      school: 'Escola Verde',
      avatar: '😊',
      onboardingComplete: false,
    };
    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem('climateEduUser', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('climateEduUser');
  };

  const completeOnboarding = (userType: 'student' | 'teacher' | 'other', data?: any) => {
    if (!user) return;
    const updatedUser: User = {
      ...user,
      userType,
      onboardingComplete: true,
      ...(userType === 'student' && data && { classId: data.classId, className: data.className }),
      ...(userType === 'teacher' && data && { teacherData: data }),
    };
    setUser(updatedUser);
    localStorage.setItem('climateEduUser', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, signup, loginWithGoogle, loginWithApple, logout, completeOnboarding }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
