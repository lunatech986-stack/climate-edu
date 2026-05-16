import { useNavigate } from 'react-router-dom';
import { GraduationCap, Users, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function Onboarding() {
  const navigate = useNavigate();
  const { completeOnboarding } = useAuth();

  const userTypes = [
    { type: 'student' as const, emoji: '🎓', icon: GraduationCap, title: 'Estudante', description: 'Participe de missões e faça a diferença', gradient: 'from-blue-500 to-cyan-500' },
    { type: 'teacher' as const, emoji: '👨‍🏫', icon: Users, title: 'Professor', description: 'Crie turmas e acompanhe seus alunos', gradient: 'from-purple-500 to-pink-500' },
    { type: 'other' as const, emoji: '🌍', icon: User, title: 'Outro', description: 'Explore e aprenda sobre sustentabilidade', gradient: 'from-green-500 to-emerald-500' },
  ];

  const handleSelectUserType = (type: 'student' | 'teacher' | 'other') => {
    if (type === 'student') navigate('/onboarding/student');
    else if (type === 'teacher') navigate('/onboarding/teacher');
    else { completeOnboarding('other'); navigate('/'); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-green-900 mb-2">Bem-vindo ao Climate Edu! 🌱</h1>
          <p className="text-gray-600">Para começar, nos conte: quem é você?</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {userTypes.map((userType) => {
            const Icon = userType.icon;
            return (
              <button key={userType.type} onClick={() => handleSelectUserType(userType.type)} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 border-2 border-transparent hover:border-green-300 group">
                <div className={`bg-gradient-to-br ${userType.gradient} p-4 rounded-2xl mb-4 text-white text-5xl flex items-center justify-center h-24 group-hover:scale-110 transition-transform`}>{userType.emoji}</div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Icon className="w-5 h-5 text-gray-700" />
                  <h3 className="text-xl font-bold text-gray-900">{userType.title}</h3>
                </div>
                <p className="text-sm text-gray-600">{userType.description}</p>
              </button>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">Você poderá alterar essas informações depois nas configurações</p>
        </div>
      </div>
    </div>
  );
}
