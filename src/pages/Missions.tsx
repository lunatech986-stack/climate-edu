import { useState } from 'react';
import { Droplet, Zap, TreePine, Recycle, Users, Camera, CheckCircle } from 'lucide-react';
import { ChallengeModal } from '@/components/ChallengeModal';
import { toast } from 'sonner';
import { useImpact } from '@/hooks/useImpact';

export default function Missions() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeMission, setActiveMission] = useState<any>(null);
  const { isCompleted, completeChallenge, completed } = useImpact();

  const categories = [
    { id: 'all', name: 'Todas', icon: '🎯', color: 'bg-gray-100 text-gray-700' },
    { id: 'water', name: 'Água', icon: '💧', color: 'bg-blue-100 text-blue-700' },
    { id: 'energy', name: 'Energia', icon: '⚡', color: 'bg-yellow-100 text-yellow-700' },
    { id: 'nature', name: 'Natureza', icon: '🌳', color: 'bg-green-100 text-green-700' },
    { id: 'recycle', name: 'Reciclagem', icon: '♻️', color: 'bg-emerald-100 text-emerald-700' },
    { id: 'community', name: 'Comunidade', icon: '🌍', color: 'bg-purple-100 text-purple-700' },
  ];

  const missions = [
    { id: 1, title: 'Tomar banhos mais curtos', category: 'water', points: 40, impact: 'Economiza 30L por dia', icon: Droplet, bgColor: 'bg-blue-100', iconColor: 'text-blue-600', validation: 'photo' },
    { id: 2, title: 'Fechar torneira ao escovar dentes', category: 'water', points: 30, impact: 'Economiza 12L por dia', icon: Droplet, bgColor: 'bg-blue-100', iconColor: 'text-blue-600', validation: 'photo' },
    { id: 3, title: 'Desligar luzes desnecessárias', category: 'energy', points: 35, impact: 'Reduz 1.5kg de CO₂', icon: Zap, bgColor: 'bg-yellow-100', iconColor: 'text-yellow-600', validation: 'photo' },
    { id: 4, title: 'Plantar uma árvore', category: 'nature', points: 60, impact: 'Captura 20kg CO₂/ano', icon: TreePine, bgColor: 'bg-green-100', iconColor: 'text-green-600', validation: 'photo + location' },
    { id: 5, title: 'Cuidar de plantas em casa', category: 'nature', points: 25, impact: 'Melhora qualidade do ar', icon: TreePine, bgColor: 'bg-green-100', iconColor: 'text-green-600', validation: 'photo' },
    { id: 6, title: 'Separar lixo reciclável', category: 'recycle', points: 35, impact: 'Recicla 2kg de resíduos', icon: Recycle, bgColor: 'bg-emerald-100', iconColor: 'text-emerald-600', validation: 'photo' },
    { id: 7, title: 'Reutilizar materiais', category: 'recycle', points: 30, impact: 'Evita descarte', icon: Recycle, bgColor: 'bg-emerald-100', iconColor: 'text-emerald-600', validation: 'photo' },
    { id: 8, title: 'Mutirão de limpeza do bairro', category: 'community', points: 80, impact: 'Ação coletiva', icon: Users, bgColor: 'bg-purple-100', iconColor: 'text-purple-600', validation: 'photo + description' },
    { id: 9, title: 'Passar um dia economizando energia', category: 'energy', points: 45, impact: 'Reduz 2kg de CO₂', icon: Zap, bgColor: 'bg-yellow-100', iconColor: 'text-yellow-600', validation: 'confirmation' },
    { id: 10, title: 'Participar de ação ambiental', category: 'community', points: 70, impact: 'Engajamento coletivo', icon: Users, bgColor: 'bg-purple-100', iconColor: 'text-purple-600', validation: 'photo' },
  ];

  const filteredMissions = selectedCategory === 'all' ? missions : missions.filter((m) => m.category === selectedCategory);
  const completedCount = completed.length;
  const availableCount = missions.length - missions.filter((m) => isCompleted(m.id)).length;

  return (
    <div className="pb-24 space-y-6">
      <div><h2 className="text-2xl font-bold text-green-900 mb-2">Missões Ambientais</h2><p className="text-gray-600">Complete missões e ganhe pontos enquanto ajuda o planeta 🌍</p></div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-md border border-green-100"><p className="text-2xl font-bold text-green-600">{completedCount}</p><p className="text-sm text-gray-600">Completas</p></div>
        <div className="bg-white rounded-xl p-4 shadow-md border border-blue-100"><p className="text-2xl font-bold text-blue-600">0</p><p className="text-sm text-gray-600">Em Progresso</p></div>
        <div className="bg-white rounded-xl p-4 shadow-md border border-purple-100"><p className="text-2xl font-bold text-purple-600">{availableCount}</p><p className="text-sm text-gray-600">Disponíveis</p></div>
      </div>

      <div className="overflow-x-auto pb-2 -mx-4 px-4">
        <div className="flex gap-2 min-w-max">
          {categories.map((category) => (
            <button key={category.id} onClick={() => setSelectedCategory(category.id)} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all ${selectedCategory === category.id ? `${category.color} ring-2 ring-green-500` : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'}`}>
              <span>{category.icon}</span><span>{category.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filteredMissions.map((mission) => {
          const Icon = mission.icon;
          const done = isCompleted(mission.id);
          return (
            <div key={mission.id} className={`bg-white rounded-xl p-4 shadow-md border hover:shadow-lg transition-all ${done ? 'border-green-300 bg-green-50/40' : 'border-green-100'}`}>
              <div className="flex items-start gap-4">
                <div className={`${mission.bgColor} p-3 rounded-xl`}><Icon className={`w-6 h-6 ${mission.iconColor}`} /></div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{mission.title}</h4>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                        <span className="font-semibold text-green-600">+{mission.points} pontos</span><span>•</span><span>{mission.impact}</span>
                      </div>
                    </div>
                    <div className={`text-xs px-2 py-1 rounded-full ${done ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>{done ? 'Concluída' : 'Disponível'}</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Validação: {mission.validation}</span>
                    {done ? (
                      <span className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-semibold"><CheckCircle className="w-4 h-4" />Concluída</span>
                    ) : (
                      <button onClick={() => setActiveMission({ id: mission.id, title: mission.title, points: mission.points, impact: mission.impact, icon: '🎯', category: mission.category })} className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm transition-colors"><Camera className="w-4 h-4" />Iniciar</button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {activeMission && (
        <ChallengeModal
          isOpen={true}
          challenge={activeMission}
          onClose={() => setActiveMission(null)}
          onChallengeCompleted={() => {
            completeChallenge(activeMission);
            toast.success(`Missão "${activeMission.title}" concluída! +${activeMission.points} pontos 🎉`);
          }}
        />
      )}
    </div>
  );
}
