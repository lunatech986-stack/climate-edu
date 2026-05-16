import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';

export type Language = 'pt' | 'en';

type Dict = Record<string, string>;

const translations: Record<Language, Dict> = {
  pt: {
    // Nav
    'nav.home': 'Início',
    'nav.missions': 'Missões',
    'nav.impact': 'Impacto',
    'nav.ranking': 'Ranking',
    'nav.community': 'Comunidade',
    'nav.teacher': 'Professor',
    'app.name': 'Climate Edu',
    'app.tagline': 'Educação Ambiental',

    // Settings
    'settings.title': 'Configurações',
    'settings.subtitle': 'Personalize sua experiência no Climate Edu ⚙️',
    'settings.account': 'Conta',
    'settings.accessibility': 'Acessibilidade ♿',
    'settings.others': 'Outros',
    'settings.profile': 'Perfil',
    'settings.profile.desc': 'Editar informações pessoais',
    'settings.notifications': 'Notificações',
    'settings.notifications.desc': 'Gerenciar alertas e lembretes',
    'settings.language': 'Idioma',
    'settings.language.pt': 'Português (Brasil)',
    'settings.language.en': 'English',
    'settings.fontSize': 'Tamanho da Fonte',
    'settings.fontSize.desc': 'Ajustar legibilidade do texto',
    'settings.fontSize.small': 'Pequeno',
    'settings.fontSize.medium': 'Médio',
    'settings.fontSize.large': 'Grande',
    'settings.highContrast': 'Alto Contraste',
    'settings.highContrast.desc': 'Melhorar visibilidade',
    'settings.darkMode': 'Modo Escuro',
    'settings.darkMode.desc': 'Reduzir brilho da tela',
    'settings.screenReader': 'Leitor de Tela',
    'settings.screenReader.desc': 'Lê em voz alta o texto dos botões em foco',
    'settings.sounds': 'Efeitos Sonoros',
    'settings.sounds.desc': 'Sons de feedback ao interagir',
    'settings.help': 'Ajuda e Suporte',
    'settings.help.desc': 'Central de ajuda',
    'settings.about': 'Sobre o Climate Edu',
    'settings.about.desc': 'Versão 1.0.0',
    'settings.logout': 'Sair',
    'settings.logout.desc': 'Encerrar sessão',
    'settings.logoutToast': 'Você saiu da sua conta',
    'settings.eraseData': 'Apagar Progresso e Dados',
    'settings.eraseData.desc': 'Remove todas as missões, conquistas e configurações',
    'settings.eraseData.confirmTitle': 'Apagar todos os dados?',
    'settings.eraseData.confirmBody': 'Esta ação é irreversível. Todo o seu progresso, conquistas, pontos, configurações e conta serão apagados permanentemente deste dispositivo.',
    'settings.eraseData.confirmBtn': 'Sim, apagar tudo',
    'settings.eraseData.cancelBtn': 'Cancelar',
    'settings.eraseData.success': 'Todos os dados foram apagados',
    'settings.a11yInfo.title': 'Recursos de Acessibilidade',
    'settings.a11yInfo.desc': 'Essas configurações ajudam a tornar o Climate Edu mais acessível para todos os usuários.',
    'settings.notifications.on': 'Notificações ativadas',
    'settings.notifications.off': 'Notificações desativadas',
    'settings.screenReader.on': 'Leitor de tela ativado',
    'settings.screenReader.off': 'Leitor de tela desativado',
    'settings.sounds.on': 'Sons ativados',
    'settings.sounds.off': 'Sons desativados',
    'settings.help.contact': 'Entre em contato: suporte@climateedu.com',
    'settings.languageChanged': 'Idioma alterado para Português',
    'settings.footer.line1': 'Climate Edu • Educação Ambiental',
    'settings.footer.line2': 'ODS 4 e 13 🌍🌱',
    'settings.footer.line3': 'Versão 1.0.0 • © 2026',
    'settings.class': 'Turma 3B',

    // About modal
    'about.title': 'Sobre o Climate Edu',
    'about.close': 'Fechar',
    'about.mission.title': '🎯 Nossa Missão',
    'about.mission.body': 'O Climate Edu é um aplicativo educativo criado para conscientizar e engajar pessoas na luta contra os problemas ambientais. Nosso objetivo é transformar conhecimento em ação, ajudando cada usuário a entender como pequenas atitudes no dia a dia podem gerar um grande impacto positivo no planeta.',
    'about.what.title': '💡 O Que Fazemos',
    'about.what.body': 'Através de desafios interativos, conteúdos educativos e atividades práticas, o app incentiva hábitos sustentáveis como a reciclagem, o uso consciente da água, a reutilização de materiais e o descarte correto de resíduos. Tudo isso de forma simples, acessível e gamificada, tornando o aprendizado mais dinâmico e motivador.',
    'about.who.title': '👥 Para Quem É',
    'about.who.body': 'O Climate Edu foi pensado especialmente para estudantes e jovens que querem fazer a diferença, mas qualquer pessoa pode participar e contribuir para um futuro mais sustentável.',
    'about.team.title': '👨‍💻 Nossa Equipe',
    'about.team.body': 'O Climate Edu foi desenvolvido por uma equipe de 5 estudantes apaixonados por tecnologia e meio ambiente, que acreditam no poder da educação como ferramenta de transformação. O projeto surgiu com a ideia de unir inovação, sustentabilidade e impacto social, criando uma solução digital capaz de incentivar atitudes conscientes desde cedo.',

    // Achievements
    'ach.title': 'Conquistas 🏆',
    'ach.unlocked': 'desbloqueadas',
    'ach.of': 'de',
    'ach.statusUnlocked': '✅ Desbloqueado',
    'ach.statusLocked': '🔒 Bloqueado',
    'ach.water.title': 'Guerreiro da Água',
    'ach.water.desc': 'Economize 500L de água',
    'ach.trees.title': 'Plantador de Árvores',
    'ach.trees.desc': 'Plante 10 árvores',
    'ach.climate.title': 'Guardião do Clima',
    'ach.climate.desc': 'Reduza 100kg de CO₂',
    'ach.recycle.title': 'Mestre da Reciclagem',
    'ach.recycle.desc': 'Recicle 50kg de resíduos',
    'ach.community.title': 'Líder Comunitário',
    'ach.community.desc': 'Complete 5 ações comunitárias',
    'ach.starter.title': 'Primeiros Passos',
    'ach.starter.desc': 'Complete 1 desafio',
    'ach.dedicated.title': 'Dedicado',
    'ach.dedicated.desc': 'Complete 10 desafios',
    'ach.committed.title': 'Comprometido',
    'ach.committed.desc': 'Complete 25 desafios',
    'ach.hero.title': 'Eco Herói',
    'ach.hero.desc': 'Complete 50 desafios',
    'ach.legend.title': 'Lenda Verde',
    'ach.legend.desc': 'Complete 100 desafios',
  },
  en: {
    // Nav
    'nav.home': 'Home',
    'nav.missions': 'Missions',
    'nav.impact': 'Impact',
    'nav.ranking': 'Ranking',
    'nav.community': 'Community',
    'nav.teacher': 'Teacher',
    'app.name': 'Climate Edu',
    'app.tagline': 'Environmental Education',

    // Settings
    'settings.title': 'Settings',
    'settings.subtitle': 'Customize your Climate Edu experience ⚙️',
    'settings.account': 'Account',
    'settings.accessibility': 'Accessibility ♿',
    'settings.others': 'Others',
    'settings.profile': 'Profile',
    'settings.profile.desc': 'Edit personal information',
    'settings.notifications': 'Notifications',
    'settings.notifications.desc': 'Manage alerts and reminders',
    'settings.language': 'Language',
    'settings.language.pt': 'Portuguese (Brazil)',
    'settings.language.en': 'English',
    'settings.fontSize': 'Font Size',
    'settings.fontSize.desc': 'Adjust text readability',
    'settings.fontSize.small': 'Small',
    'settings.fontSize.medium': 'Medium',
    'settings.fontSize.large': 'Large',
    'settings.highContrast': 'High Contrast',
    'settings.highContrast.desc': 'Improve visibility',
    'settings.darkMode': 'Dark Mode',
    'settings.darkMode.desc': 'Reduce screen brightness',
    'settings.screenReader': 'Screen Reader',
    'settings.screenReader.desc': 'Reads focused button text aloud',
    'settings.sounds': 'Sound Effects',
    'settings.sounds.desc': 'Feedback sounds on interaction',
    'settings.help': 'Help & Support',
    'settings.help.desc': 'Help center',
    'settings.about': 'About Climate Edu',
    'settings.about.desc': 'Version 1.0.0',
    'settings.logout': 'Log out',
    'settings.logout.desc': 'End session',
    'settings.logoutToast': 'You signed out',
    'settings.eraseData': 'Erase Progress & Data',
    'settings.eraseData.desc': 'Removes all missions, achievements and settings',
    'settings.eraseData.confirmTitle': 'Erase all data?',
    'settings.eraseData.confirmBody': 'This action is irreversible. All your progress, achievements, points, settings and account will be permanently erased from this device.',
    'settings.eraseData.confirmBtn': 'Yes, erase everything',
    'settings.eraseData.cancelBtn': 'Cancel',
    'settings.eraseData.success': 'All data has been erased',
    'settings.a11yInfo.title': 'Accessibility Features',
    'settings.a11yInfo.desc': 'These settings help make Climate Edu more accessible to all users.',
    'settings.notifications.on': 'Notifications enabled',
    'settings.notifications.off': 'Notifications disabled',
    'settings.screenReader.on': 'Screen reader enabled',
    'settings.screenReader.off': 'Screen reader disabled',
    'settings.sounds.on': 'Sounds enabled',
    'settings.sounds.off': 'Sounds disabled',
    'settings.help.contact': 'Contact us: support@climateedu.com',
    'settings.languageChanged': 'Language changed to English',
    'settings.footer.line1': 'Climate Edu • Environmental Education',
    'settings.footer.line2': 'SDG 4 and 13 🌍🌱',
    'settings.footer.line3': 'Version 1.0.0 • © 2026',
    'settings.class': 'Class 3B',

    // About modal
    'about.title': 'About Climate Edu',
    'about.close': 'Close',
    'about.mission.title': '🎯 Our Mission',
    'about.mission.body': 'Climate Edu is an educational app created to raise awareness and engage people in the fight against environmental problems. Our goal is to turn knowledge into action, helping each user understand how small daily attitudes can create a great positive impact on the planet.',
    'about.what.title': '💡 What We Do',
    'about.what.body': 'Through interactive challenges, educational content, and practical activities, the app encourages sustainable habits such as recycling, conscious water use, reusing materials, and proper waste disposal. All in a simple, accessible, and gamified way, making learning more dynamic and motivating.',
    'about.who.title': '👥 Who It Is For',
    'about.who.body': 'Climate Edu was designed especially for students and young people who want to make a difference, but anyone can participate and contribute to a more sustainable future.',
    'about.team.title': '👨‍💻 Our Team',
    'about.team.body': 'Climate Edu was developed by a team of 5 students passionate about technology and the environment, who believe in the power of education as a tool for transformation. The project was born with the idea of combining innovation, sustainability, and social impact, creating a digital solution capable of encouraging conscious attitudes from an early age.',

    // Achievements
    'ach.title': 'Achievements 🏆',
    'ach.unlocked': 'unlocked',
    'ach.of': 'of',
    'ach.statusUnlocked': '✅ Unlocked',
    'ach.statusLocked': '🔒 Locked',
    'ach.water.title': 'Water Warrior',
    'ach.water.desc': 'Save 500L of water',
    'ach.trees.title': 'Tree Planter',
    'ach.trees.desc': 'Plant 10 trees',
    'ach.climate.title': 'Climate Guardian',
    'ach.climate.desc': 'Reduce 100kg of CO₂',
    'ach.recycle.title': 'Recycling Master',
    'ach.recycle.desc': 'Recycle 50kg of waste',
    'ach.community.title': 'Community Leader',
    'ach.community.desc': 'Complete 5 community actions',
    'ach.starter.title': 'First Steps',
    'ach.starter.desc': 'Complete 1 challenge',
    'ach.dedicated.title': 'Dedicated',
    'ach.dedicated.desc': 'Complete 10 challenges',
    'ach.committed.title': 'Committed',
    'ach.committed.desc': 'Complete 25 challenges',
    'ach.hero.title': 'Eco Hero',
    'ach.hero.desc': 'Complete 50 challenges',
    'ach.legend.title': 'Green Legend',
    'ach.legend.desc': 'Complete 100 challenges',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('climateEduLanguage');
    return (saved as Language) || 'pt';
  });

  useEffect(() => {
    localStorage.setItem('climateEduLanguage', language);
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
  }, [language]);

  const setLanguage = useCallback((lang: Language) => setLanguageState(lang), []);

  const t = useCallback(
    (key: string) => translations[language][key] ?? translations.pt[key] ?? key,
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
}
