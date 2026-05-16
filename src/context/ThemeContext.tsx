import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';

interface ThemeContextType {
  darkMode: boolean;
  toggleDarkMode: () => void;
  fontSize: 'small' | 'medium' | 'large';
  setFontSize: (size: 'small' | 'medium' | 'large') => void;
  highContrast: boolean;
  toggleHighContrast: () => void;
  screenReader: boolean;
  toggleScreenReader: () => void;
  soundEffects: boolean;
  toggleSoundEffects: () => void;
  notifications: boolean;
  toggleNotifications: () => void;
  speak: (text: string) => void;
  playSound: (type?: 'success' | 'click' | 'error') => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('climateEduDarkMode');
    return saved ? JSON.parse(saved) : false;
  });

  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>(() => {
    const saved = localStorage.getItem('climateEduFontSize');
    return (saved as 'small' | 'medium' | 'large') || 'medium';
  });

  const [highContrast, setHighContrast] = useState(() => {
    const saved = localStorage.getItem('climateEduHighContrast');
    return saved ? JSON.parse(saved) : false;
  });

  const [screenReader, setScreenReader] = useState(() => {
    const saved = localStorage.getItem('climateEduScreenReader');
    return saved ? JSON.parse(saved) : false;
  });

  const [soundEffects, setSoundEffects] = useState(() => {
    const saved = localStorage.getItem('climateEduSoundEffects');
    return saved ? JSON.parse(saved) : true;
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('climateEduNotifications');
    return saved ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    localStorage.setItem('climateEduDarkMode', JSON.stringify(darkMode));
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('climateEduFontSize', fontSize);
    document.documentElement.setAttribute('data-font-size', fontSize);
  }, [fontSize]);

  useEffect(() => {
    localStorage.setItem('climateEduHighContrast', JSON.stringify(highContrast));
    document.documentElement.classList.toggle('high-contrast', highContrast);
  }, [highContrast]);

  useEffect(() => {
    localStorage.setItem('climateEduScreenReader', JSON.stringify(screenReader));
  }, [screenReader]);

  useEffect(() => {
    localStorage.setItem('climateEduSoundEffects', JSON.stringify(soundEffects));
  }, [soundEffects]);

  useEffect(() => {
    localStorage.setItem('climateEduNotifications', JSON.stringify(notifications));
  }, [notifications]);

  const speak = useCallback((text: string) => {
    if (!screenReader || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
  }, [screenReader]);

  const playSound = useCallback((type: 'success' | 'click' | 'error' = 'click') => {
    if (!soundEffects) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      const freq = type === 'success' ? 880 : type === 'error' ? 220 : 600;
      osc.frequency.value = freq;
      osc.type = 'sine';
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    } catch {
      // ignore
    }
  }, [soundEffects]);

  // Leitor de tela: anuncia o foco em botões/links
  useEffect(() => {
    if (!screenReader) return;
    const handleFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      const text = target.getAttribute('aria-label') || target.innerText || target.getAttribute('title');
      if (text && text.trim().length > 0 && text.trim().length < 200) {
        speak(text.trim());
      }
    };
    document.addEventListener('focusin', handleFocus);
    return () => document.removeEventListener('focusin', handleFocus);
  }, [screenReader, speak]);

  return (
    <ThemeContext.Provider value={{
      darkMode,
      toggleDarkMode: () => setDarkMode(!darkMode),
      fontSize,
      setFontSize,
      highContrast,
      toggleHighContrast: () => setHighContrast(!highContrast),
      screenReader,
      toggleScreenReader: () => setScreenReader(!screenReader),
      soundEffects,
      toggleSoundEffects: () => setSoundEffects(!soundEffects),
      notifications,
      toggleNotifications: () => setNotifications(!notifications),
      speak,
      playSound,
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
}
