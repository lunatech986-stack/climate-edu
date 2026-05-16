import { Droplet, Zap, TreePine, Recycle, Users, ChevronRight, Camera, CheckCircle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';
import { ChallengeModal } from '@/components/ChallengeModal';
import { ChallengeDetailsModal } from '@/components/ChallengeDetailsModal';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useImpact } from '@/hooks/useImpact';

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { stats, isCompleted, completeChallenge } = useImpact();
  const [selectedChallengeForComplete, setSelectedChallengeForComplete] = useState<any | null>(null);
  const [selectedChallengeForDetails, setSelectedChallengeForDetails] = useState<any | null>(null);
  const [schoolName, setSchoolName] = useState(() => localStorage.getItem('climateEduSchool') || '');
  const [isEditingSchool, setIsEditingSchool] = useState(false);
  const [schoolInput, setSchoolInput] = useState(schoolName);

  const handleSaveSchool = () => {
    const trimmed = schoolInput.trim();
    setSchoolName(trimmed);
    localStorage.setItem('climateEduSchool', trimmed);
    setIsEditingSchool(false);
  };

  const todaysChallenges = [
    { id: 'today-1', title: 'Ir para escola a pé ou de bicicleta', category: 'pollution', icon: '🚶‍♂️🚲', points: 50, impact: 'Reduz 2kg de CO₂', color: 'from-blue-500 to-cyan-500' },
    { id: 'today-2', title: 'Economizar água por um dia', category: 'water', icon: '💧', points: 40, impact: 'Economiza 50L de água', color: 'from-cyan-500 to-blue-600' },
    { id: 'today-3', title: 'Evitar uso de plástico no dia', category: 'recycle', icon: '♻️', points: 45, impact: 'Reduz resíduos plásticos', color: 'from-emerald-500 to-green-600' },
  ];

  const weeklyMissions = [
    { id: 'week-1', category: 'water', title: 'Reduzir tempo de banho', points: 35, impact: 'Economiza 15L por dia', icon: Droplet, bgColor: 'bg-blue-100', iconColor: 'text-blue-600' },
    { id: 'week-2', category: 'energy', title: 'Desligar luzes desnecessárias', points: 30, impact: 'Reduz 1kg de CO₂', icon: Zap, bgColor: 'bg-yellow-100', iconColor: 'text-yellow-600' },
    { id: 'week-3', category: 'nature', title: 'Plantar uma árvore', points: 60, impact: 'Captura 20kg CO₂/ano', icon: TreePine, bgColor: 'bg-green-100', iconColor: 'text-green-600' },
    { id: 'week-4', category: 'recycle', title: 'Separar lixo reciclável', points: 35, impact: 'Recicla 2kg de resíduos', icon: Recycle, bgColor: 'bg-emerald-100', iconColor: 'text-emerald-600' },
  ];

  const statCards = [
    { label: 'CO₂ Reduzido', value: `${stats.co2}kg`, icon: '🌍' },
    { label: 'Água Economizada', value: `${stats.water}L`, icon: '💧' },
    { label: 'Árvores Plantadas', value: `${stats.trees}`, icon: '🌱' },
    { label: 'Pontos', value: `${stats.totalPoints}`, icon: '🏆' },
  ];

  return (
    <div className="pb-24 space-y-6">
      <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg">
        <h2 className="text-2xl font-bold mb-1">Olá, {user?.name || 'Estudante'}! 👋</h2>
        <div className="mb-4">
          {isEditingSchool ? (
            <div className="flex items-center gap-2 mt-1">
              <input
                type="text"
                value={schoolInput}
                onChange={(e) => setSchoolInput(e.target.value)}
                placeholder="Digite o nome da sua escola"
                className="px-3 py-1.5 rounded-lg text-sm text-gray-900 bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/50 flex-1"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && handleSaveSchool()}
              />
              <button onClick={handleSaveSchool} className="px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-lg text-sm transition-colors">Salvar</button>
            </div>
          ) : (
            <p className="text-green-50 cursor-pointer hover:underline" onClick={() => { setSchoolInput(schoolName); setIsEditingSchool(true); }}>
              {schoolName ? `🏫 ${schoolName}` : '📝 Clique aqui para cadastrar sua escola'}
            </p>
          )}
        </div>
        <p className="text-green-50 mb-4">Comece sua jornada ambiental! Complete missões e faça a diferença pelo planeta.</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {statCards.map((stat) => (
            <div key={stat.label} className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <p className="text-xl font-bold">{stat.value}</p>
              <p className="text-xs text-green-50">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-green-900">Desafios de Hoje 🎯</h3>
          <span className="text-sm text-green-600">+Pontos Extras</span>
        </div>
        <div className="space-y-3">
          {todaysChallenges.map((challenge) => {
            const done = isCompleted(challenge.id);
            return (
              <div key={challenge.id} className={`bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow border ${done ? 'border-green-300 bg-green-50/40' : 'border-green-100'}`}>
                <div className="flex items-start gap-4">
                  <div className={`bg-gradient-to-br ${challenge.color} p-3 rounded-xl text-white text-2xl`}>{challenge.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-gray-900 mb-1">{challenge.title}</h4>
                      {done && <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full whitespace-nowrap">Concluído</span>}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <span className="font-semibold text-green-600">+{challenge.points} pontos</span>
                      <span>•</span>
                      <span>{challenge.impact}</span>
                    </div>
                    <div className="mt-3 flex gap-2">
                      {done ? (
                        <span className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-semibold"><CheckCircle className="w-4 h-4" />Concluído</span>
                      ) : (
                        <button className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm transition-colors" onClick={() => setSelectedChallengeForComplete(challenge)}>
                          <Camera className="w-4 h-4" />Completar
                        </button>
                      )}
                      <button className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm transition-colors" onClick={() => setSelectedChallengeForDetails(challenge)}>Detalhes</button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-green-900">Missões da Semana</h3>
          <button onClick={() => navigate('/missions')} className="text-sm text-green-600 hover:text-green-700 flex items-center gap-1">Ver todas<ChevronRight className="w-4 h-4" /></button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {weeklyMissions.map((mission) => {
            const Icon = mission.icon;
            const done = isCompleted(mission.id);
            return (
              <div key={mission.id} className={`bg-white rounded-xl p-4 shadow-md border ${done ? 'border-green-300 bg-green-50/40' : 'border-green-100'}`}>
                <div className="flex items-start gap-3 mb-3">
                  <div className={`${mission.bgColor} p-3 rounded-lg`}><Icon className={`w-5 h-5 ${mission.iconColor}`} /></div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">{mission.title}</h4>
                    <p className="text-xs text-green-600 font-semibold">+{mission.points} pontos</p>
                  </div>
                </div>
                {done ? (
                  <div className="w-full mt-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-semibold flex items-center justify-center gap-2">
                    <CheckCircle className="w-4 h-4" />Concluída
                  </div>
                ) : (
                  <button onClick={() => setSelectedChallengeForComplete(mission)} className="w-full mt-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm transition-colors">Iniciar Missão</button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-start gap-4">
          <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl"><Users className="w-6 h-6" /></div>
          <div className="flex-1">
            <div className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs mb-2">Desafio da Comunidade</div>
            <h4 className="text-xl font-bold mb-2">Semana Sem Plástico 🌍</h4>
            <p className="text-purple-50 text-sm mb-4">Participe do desafio coletivo! Seja o primeiro a registrar uma ação.</p>
            <div className="flex items-center gap-3">
              <button onClick={() => { toast.success('Você entrou no desafio Semana Sem Plástico! 🌍'); navigate('/community'); }} className="px-4 py-2 bg-white text-purple-600 hover:bg-purple-50 rounded-lg text-sm transition-colors">Participar Agora</button>
              <span className="text-sm">+100 pontos</span>
            </div>
          </div>
        </div>
      </div>

      {selectedChallengeForComplete && (
        <ChallengeModal
          isOpen={true}
          challenge={selectedChallengeForComplete}
          onClose={() => setSelectedChallengeForComplete(null)}
          onChallengeCompleted={() => {
            completeChallenge(selectedChallengeForComplete);
            toast.success(`Desafio "${selectedChallengeForComplete.title}" concluído! +${selectedChallengeForComplete.points} pontos 🎉`);
          }}
        />
      )}
      {selectedChallengeForDetails && <ChallengeDetailsModal isOpen={true} challenge={selectedChallengeForDetails} onClose={() => setSelectedChallengeForDetails(null)} />}
    </div>
  );
}
