import { useState } from 'react';
import { ChevronRight, User, Bell, Eye, Type, Volume2, Moon, Globe, HelpCircle, LogOut, X, Trash2, AlertTriangle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export default function Settings() {
  const { user, logout } = useAuth();
  const {
    darkMode, toggleDarkMode,
    fontSize, setFontSize,
    highContrast, toggleHighContrast,
    screenReader, toggleScreenReader,
    soundEffects, toggleSoundEffects,
    notifications, toggleNotifications,
    speak, playSound,
  } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showEraseModal, setShowEraseModal] = useState(false);

  const handleEraseAll = () => {
    // Wipe every Climate Edu key + any related state
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && (k.startsWith('climateEdu') || k.startsWith('climate-edu'))) keysToRemove.push(k);
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));
    try { sessionStorage.clear(); } catch {}
    window.dispatchEvent(new Event('impactUpdated'));
    logout();
    setShowEraseModal(false);
    toast.success(t('settings.eraseData.success'));
    setTimeout(() => { window.location.href = '/login'; }, 400);
  };

  const handleLanguageChange = (lang: 'pt' | 'en') => {
    setLanguage(lang);
    setShowLanguageModal(false);
    toast.success(lang === 'pt' ? 'Idioma alterado para Português' : 'Language changed to English');
  };

  const accountSettings = [
    { icon: User, label: t('settings.profile'), description: t('settings.profile.desc'), action: () => navigate('/onboarding') },
    { icon: Bell, label: t('settings.notifications'), description: t('settings.notifications.desc'), toggle: true, value: notifications, onChange: () => { toggleNotifications(); toast.success(!notifications ? t('settings.notifications.on') : t('settings.notifications.off')); } },
    { icon: Globe, label: t('settings.language'), description: language === 'pt' ? t('settings.language.pt') : t('settings.language.en'), action: () => setShowLanguageModal(true) },
  ];

  const accessibilitySettings = [
    { icon: Type, label: t('settings.fontSize'), description: t('settings.fontSize.desc'), component: 'fontsize' as const },
    { icon: Eye, label: t('settings.highContrast'), description: t('settings.highContrast.desc'), toggle: true as const, value: highContrast, onChange: toggleHighContrast },
    { icon: Moon, label: t('settings.darkMode'), description: t('settings.darkMode.desc'), toggle: true as const, value: darkMode, onChange: toggleDarkMode },
    { icon: Volume2, label: t('settings.screenReader'), description: t('settings.screenReader.desc'), toggle: true as const, value: screenReader, onChange: () => { toggleScreenReader(); const willEnable = !screenReader; if (willEnable) { speak(t('settings.screenReader.on')); toast.success(t('settings.screenReader.on')); } else { window.speechSynthesis?.cancel(); toast.success(t('settings.screenReader.off')); } } },
    { icon: Volume2, label: t('settings.sounds'), description: t('settings.sounds.desc'), toggle: true as const, value: soundEffects, onChange: () => { toggleSoundEffects(); if (!soundEffects) { setTimeout(() => playSound('success'), 50); } toast.success(!soundEffects ? t('settings.sounds.on') : t('settings.sounds.off')); } },
  ];

  const otherSettings = [
    { icon: HelpCircle, label: t('settings.help'), description: t('settings.help.desc'), action: () => toast.info(t('settings.help.contact')) },
    { icon: HelpCircle, label: t('settings.about'), description: t('settings.about.desc'), action: () => setShowAboutModal(true) },
    { icon: LogOut, label: t('settings.logout'), description: t('settings.logout.desc'), action: () => { logout(); navigate('/login'); toast.success(t('settings.logoutToast')); }, danger: true },
    { icon: Trash2, label: t('settings.eraseData'), description: t('settings.eraseData.desc'), action: () => setShowEraseModal(true), danger: true },
  ];

  const ToggleButton = ({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) => (
    <button onClick={() => onChange(!value)} className={`relative w-12 h-6 rounded-full transition-colors ${value ? 'bg-green-500' : 'bg-gray-300'}`}>
      <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${value ? 'translate-x-6' : 'translate-x-0.5'}`} />
    </button>
  );

  return (
    <div className="pb-24 space-y-6">
      <div><h2 className="text-2xl font-bold text-green-900 mb-2">{t('settings.title')}</h2><p className="text-gray-600">{t('settings.subtitle')}</p></div>

      <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-5 text-white shadow-lg">
        <div className="flex items-center gap-4">
          <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full text-4xl">😊</div>
          <div className="flex-1"><h3 className="text-xl font-bold mb-1">{user?.name || 'Estudante'}</h3><p className="text-green-50 text-sm">{user?.school || 'Escola Verde'} • {t('settings.class')}</p></div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('settings.account')}</h3>
        <div className="bg-white rounded-xl shadow-md border border-green-100 overflow-hidden">
          {accountSettings.map((setting, index) => {
            const Icon = setting.icon;
            return (
              <div key={index}>
                <div className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors">
                  <div className="bg-green-100 p-3 rounded-lg"><Icon className="w-5 h-5 text-green-600" /></div>
                  <div className="flex-1 text-left"><p className="font-semibold text-gray-900">{setting.label}</p><p className="text-sm text-gray-600">{setting.description}</p></div>
                  {setting.toggle ? <ToggleButton value={setting.value!} onChange={() => setting.onChange?.()} /> : <button onClick={setting.action}><ChevronRight className="w-5 h-5 text-gray-400" /></button>}
                </div>
                {index < accountSettings.length - 1 && <div className="border-b border-gray-100 mx-4" />}
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('settings.accessibility')}</h3>
        <div className="bg-white rounded-xl shadow-md border border-green-100 overflow-hidden">
          {accessibilitySettings.map((setting, index) => {
            const Icon = setting.icon;
            return (
              <div key={index}>
                <div className="p-4">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="bg-blue-100 p-3 rounded-lg"><Icon className="w-5 h-5 text-blue-600" /></div>
                    <div className="flex-1"><p className="font-semibold text-gray-900">{setting.label}</p><p className="text-sm text-gray-600">{setting.description}</p></div>
                    {setting.toggle && <ToggleButton value={setting.value!} onChange={() => setting.onChange?.()} />}
                  </div>
                  {setting.component === 'fontsize' && (
                    <div className="flex gap-3">
                      {(['small', 'medium', 'large'] as const).map((size) => (
                        <button key={size} onClick={() => setFontSize(size)} className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all ${fontSize === size ? 'border-green-500 bg-green-50 text-green-700' : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-300'}`}>
                          <p className={`font-semibold mb-1 ${size === 'small' ? 'text-xs' : size === 'medium' ? 'text-sm' : 'text-base'}`}>{t(`settings.fontSize.${size}`)}</p>
                          <p className={size === 'small' ? 'text-xs' : size === 'medium' ? 'text-sm' : 'text-base'}>Aa</p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {index < accessibilitySettings.length - 1 && <div className="border-b border-gray-100 mx-4" />}
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex gap-3">
          <div className="text-xl">ℹ️</div>
          <div><p className="text-sm text-blue-900 font-semibold mb-1">{t('settings.a11yInfo.title')}</p><p className="text-sm text-blue-700">{t('settings.a11yInfo.desc')}</p></div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('settings.others')}</h3>
        <div className="bg-white rounded-xl shadow-md border border-green-100 overflow-hidden">
          {otherSettings.map((setting, index) => {
            const Icon = setting.icon;
            return (
              <div key={index}>
                <button onClick={setting.action} className={`w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors ${setting.danger ? 'hover:bg-red-50' : ''}`}>
                  <div className={`p-3 rounded-lg ${setting.danger ? 'bg-red-100' : 'bg-gray-100'}`}><Icon className={`w-5 h-5 ${setting.danger ? 'text-red-600' : 'text-gray-600'}`} /></div>
                  <div className="flex-1 text-left"><p className={`font-semibold ${setting.danger ? 'text-red-600' : 'text-gray-900'}`}>{setting.label}</p><p className="text-sm text-gray-600">{setting.description}</p></div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
                {index < otherSettings.length - 1 && <div className="border-b border-gray-100 mx-4" />}
              </div>
            );
          })}
        </div>
      </div>

      <div className="text-center text-sm text-gray-500 space-y-1"><p>{t('settings.footer.line1')}</p><p>{t('settings.footer.line2')}</p><p className="text-xs">{t('settings.footer.line3')}</p></div>

      {/* Language Modal */}
      {showLanguageModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4" onClick={() => setShowLanguageModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">{t('settings.language')}</h3>
              <button onClick={() => setShowLanguageModal(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5 text-gray-500" /></button>
            </div>
            <div className="space-y-2">
              {([
                { code: 'pt' as const, flag: '🇧🇷', label: t('settings.language.pt') },
                { code: 'en' as const, flag: '🇺🇸', label: t('settings.language.en') },
              ]).map((opt) => (
                <button
                  key={opt.code}
                  onClick={() => handleLanguageChange(opt.code)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${language === opt.code ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}
                >
                  <span className="text-2xl">{opt.flag}</span>
                  <span className="flex-1 text-left font-semibold text-gray-900">{opt.label}</span>
                  {language === opt.code && <span className="text-green-600 font-bold">✓</span>}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* About Modal */}
      {showAboutModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4" onClick={() => setShowAboutModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-gray-100 flex items-center justify-between p-5 rounded-t-2xl">
              <h3 className="text-xl font-bold text-green-900">{t('about.title')}</h3>
              <button onClick={() => setShowAboutModal(false)} className="p-1 hover:bg-gray-100 rounded-lg" aria-label={t('about.close')}><X className="w-5 h-5 text-gray-500" /></button>
            </div>
            <div className="p-6 space-y-5">
              <section>
                <h4 className="text-base font-bold text-green-900 mb-2">{t('about.mission.title')}</h4>
                <p className="text-sm text-gray-700 leading-relaxed">{t('about.mission.body')}</p>
              </section>
              <section>
                <h4 className="text-base font-bold text-green-900 mb-2">{t('about.what.title')}</h4>
                <p className="text-sm text-gray-700 leading-relaxed">{t('about.what.body')}</p>
              </section>
              <section>
                <h4 className="text-base font-bold text-green-900 mb-2">{t('about.who.title')}</h4>
                <p className="text-sm text-gray-700 leading-relaxed">{t('about.who.body')}</p>
              </section>
              <section>
                <h4 className="text-base font-bold text-green-900 mb-2">{t('about.team.title')}</h4>
                <p className="text-sm text-gray-700 leading-relaxed">{t('about.team.body')}</p>
              </section>
              <div className="text-center text-xs text-gray-500 pt-2 border-t border-gray-100">
                <p>{t('settings.footer.line1')}</p>
                <p>{t('settings.footer.line2')}</p>
                <p className="mt-1">{t('settings.footer.line3')}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Erase Data Modal */}
      {showEraseModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4" onClick={() => setShowEraseModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-center w-14 h-14 mx-auto mb-4 bg-red-100 rounded-full">
              <AlertTriangle className="w-7 h-7 text-red-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 text-center mb-2">{t('settings.eraseData.confirmTitle')}</h3>
            <p className="text-sm text-gray-600 text-center mb-6">{t('settings.eraseData.confirmBody')}</p>
            <div className="flex gap-3">
              <button onClick={() => setShowEraseModal(false)} className="flex-1 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold transition-colors">
                {t('settings.eraseData.cancelBtn')}
              </button>
              <button onClick={handleEraseAll} className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
                <Trash2 className="w-4 h-4" />
                {t('settings.eraseData.confirmBtn')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
