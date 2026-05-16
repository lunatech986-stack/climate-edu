import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Target, BarChart3, Trophy, Users, Leaf, Settings, GraduationCap } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';

export function AppLayout() {
  const location = useLocation();
  const { user } = useAuth();
  const { darkMode } = useTheme();
  const { t } = useLanguage();
  const isTeacher = user?.userType === 'teacher';

  const baseItems = [
    { path: '/', icon: Home, label: t('nav.home') },
    { path: '/missions', icon: Target, label: t('nav.missions') },
    { path: '/impact', icon: BarChart3, label: t('nav.impact') },
    { path: '/ranking', icon: Trophy, label: t('nav.ranking') },
    { path: '/community', icon: Users, label: t('nav.community') },
  ];

  const navItems = isTeacher
    ? [...baseItems, { path: '/teacher', icon: GraduationCap, label: t('nav.teacher') }]
    : baseItems;

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50'}`}>
      <header className={`${darkMode ? 'bg-gray-800/95' : 'bg-white/80'} backdrop-blur-sm border-b ${darkMode ? 'border-gray-700' : 'border-green-200'} sticky top-0 z-50`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-2 rounded-xl">
                <Leaf className="text-white w-6 h-6" />
              </div>
              <div>
                <h1 className={`text-xl font-bold ${darkMode ? 'text-green-400' : 'text-green-900'}`}>{t('app.name')}</h1>
                <p className="text-xs text-green-600">{t('app.tagline')}</p>
              </div>
            </div>
            <Link to="/settings" className={`flex items-center gap-2 px-3 py-2 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-green-50'} rounded-lg transition-colors`}>
              <Settings className={`w-6 h-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`} />
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      <nav className={`fixed bottom-0 left-0 right-0 ${darkMode ? 'bg-gray-800/95' : 'bg-white/95'} backdrop-blur-sm border-t ${darkMode ? 'border-gray-700' : 'border-green-200'} z-50`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-around py-3">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'text-green-600 bg-green-50'
                      : `${darkMode ? 'text-gray-400 hover:text-green-500' : 'text-gray-600 hover:text-green-600'} hover:bg-green-50/50`
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}
