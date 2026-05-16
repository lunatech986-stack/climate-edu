import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, ChevronLeft, Users } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function OnboardingStudent() {
  const navigate = useNavigate();
  const { completeOnboarding } = useAuth();
  const [communityCode, setCommunityCode] = useState('');
  const [error, setError] = useState('');

  const handleComplete = () => {
    if (!communityCode.trim()) {
      setError('Por favor, digite o código da comunidade');
      return;
    }
    completeOnboarding('student', { classId: communityCode.trim(), className: `Comunidade ${communityCode.trim()}` });
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <button onClick={() => navigate('/onboarding')} className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6">
          <ChevronLeft className="w-5 h-5" />Voltar
        </button>
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-4 rounded-2xl text-white">
              <GraduationCap className="w-12 h-12" />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-center text-green-900 mb-2">Encontre uma comunidade na sua escola 🏫</h1>
          <p className="text-center text-gray-600 mb-8">Digite o código da comunidade fornecido pelo seu professor</p>

          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl">
              <Users className="w-6 h-6 text-blue-600 shrink-0" />
              <p className="text-sm text-blue-800">Peça o código da comunidade ao seu professor ou coordenador da escola.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Código da Comunidade</label>
              <input
                type="text"
                value={communityCode}
                onChange={(e) => { setCommunityCode(e.target.value.toUpperCase()); setError(''); }}
                placeholder="Ex: ECO2024"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-center text-xl font-bold tracking-widest focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent uppercase"
                maxLength={10}
              />
              {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={handleComplete}
              disabled={!communityCode.trim()}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-3 rounded-lg transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Entrar na Comunidade
            </button>
            <div className="relative">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-300"></div></div>
              <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-500">ou</span></div>
            </div>
            <button
              onClick={() => { completeOnboarding('student', { classId: null, className: null }); navigate('/'); }}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-lg transition-all font-medium"
            >
              Pular por enquanto
            </button>
          </div>

          <p className="text-xs text-center text-gray-500 mt-4">
            Não tem um código? Peça ao seu professor para criar uma comunidade.
          </p>
        </div>
      </div>
    </div>
  );
}
