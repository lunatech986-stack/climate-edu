import { useState } from 'react';
import { Users, Plus, Crown, Target, Calendar, CheckCircle, X } from 'lucide-react';
import { toast } from 'sonner';

export default function Community() {
  const [myCommunities, setMyCommunities] = useState<{ id: number; name: string; code: string }[]>(() => {
    const saved = localStorage.getItem('climateEduCommunities');
    return saved ? JSON.parse(saved) : [];
  });
  const [joinedChallenges, setJoinedChallenges] = useState<number[]>(() => {
    const saved = localStorage.getItem('climateEduJoinedChallenges');
    return saved ? JSON.parse(saved) : [];
  });
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [communityCode, setCommunityCode] = useState('');
  const [newCommunityName, setNewCommunityName] = useState('');

  const handleJoinCommunity = () => {
    const code = communityCode.trim().toUpperCase();
    if (!code) { toast.error('Digite um código válido'); return; }
    if (myCommunities.some((c) => c.code === code)) { toast.error('Você já está nesta comunidade'); return; }

    // Valida o código contra turmas criadas por professores
    let teacherClasses: any[] = [];
    try {
      const raw = localStorage.getItem('climateEduTeacherClasses');
      teacherClasses = raw ? JSON.parse(raw) : [];
    } catch { teacherClasses = []; }

    const matched = teacherClasses.find((c) => (c.code || '').toUpperCase() === code);
    if (!matched) {
      toast.error('Código inválido. Peça o código atualizado ao seu professor.');
      return;
    }

    const updated = [...myCommunities, { id: Date.now(), name: matched.className || `Turma ${code}`, code }];
    setMyCommunities(updated);
    localStorage.setItem('climateEduCommunities', JSON.stringify(updated));
    toast.success(`Bem-vindo à turma ${matched.className}! 🌍`);
    setCommunityCode('');
    setShowJoinModal(false);
  };

  const handleCreateCommunity = () => {
    const name = newCommunityName.trim();
    if (!name) { toast.error('Digite um nome válido'); return; }
    const code = name.substring(0, 4).toUpperCase() + Math.floor(Math.random() * 1000);
    const updated = [...myCommunities, { id: Date.now(), name, code }];
    setMyCommunities(updated);
    localStorage.setItem('climateEduCommunities', JSON.stringify(updated));
    toast.success(`Comunidade "${name}" criada! Código: ${code} 👨‍🏫`);
    setNewCommunityName('');
    setShowCreateModal(false);
  };

  const handleJoinChallenge = (challengeId: number, title: string) => {
    if (joinedChallenges.includes(challengeId)) { toast.info('Você já está participando deste desafio'); return; }
    const updated = [...joinedChallenges, challengeId];
    setJoinedChallenges(updated);
    localStorage.setItem('climateEduJoinedChallenges', JSON.stringify(updated));
    toast.success(`Você entrou no desafio "${title}"! 🎯`);
  };

  const activeChallenges = [
    { id: 1, title: 'Semana Sem Plástico', community: 'Geral', description: 'Evitar uso de plástico descartável por uma semana', participants: 0, totalMembers: 0, endDate: '2026-04-30', reward: 100, icon: '♻️', progress: 0 },
    { id: 2, title: 'Plantio de Árvores', community: 'Geral', description: 'Meta: plantar 20 árvores na sua região', participants: 0, totalMembers: 0, endDate: '2026-04-28', reward: 150, icon: '🌳', progress: 0, currentAmount: 0, goalAmount: 20 },
    { id: 3, title: 'Economia de Energia', community: 'Geral', description: 'Reduzir consumo de energia durante o mês', participants: 0, totalMembers: 0, endDate: '2026-04-30', reward: 120, icon: '⚡', progress: 0 },
  ];

  const getDaysRemaining = (endDate: string) => {
    const today = new Date();
    const end = new Date(endDate);
    return Math.ceil((end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="pb-24 space-y-6">
      <div><h2 className="text-2xl font-bold text-green-900 mb-2">Comunidades</h2><p className="text-gray-600">Participe de desafios coletivos com sua turma e escola 🌍</p></div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Minhas Comunidades</h3>
          <button onClick={() => setShowJoinModal(true)} className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm transition-colors"><Plus className="w-4 h-4" />Entrar</button>
        </div>
        {myCommunities.length === 0 ? (
          <div className="bg-white rounded-xl p-8 shadow-md border border-green-100 text-center">
            <div className="text-4xl mb-3">🏫</div>
            <h4 className="font-semibold text-gray-900 mb-2">Nenhuma comunidade ainda</h4>
            <p className="text-sm text-gray-600 mb-4">Entre em uma comunidade para participar de desafios coletivos com sua turma.</p>
            <button onClick={() => setShowJoinModal(true)} className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm transition-colors">Buscar Comunidades</button>
          </div>
        ) : (
          <div className="space-y-2">
            {myCommunities.map((c) => (
              <div key={c.id} className="bg-white rounded-xl p-4 shadow-md border border-green-100 flex items-center justify-between">
                <div><h4 className="font-semibold text-gray-900">{c.name}</h4><p className="text-xs text-gray-600">Código: {c.code}</p></div>
                <button onClick={() => { const updated = myCommunities.filter((m) => m.id !== c.id); setMyCommunities(updated); localStorage.setItem('climateEduCommunities', JSON.stringify(updated)); toast.success('Você saiu da comunidade'); }} className="text-sm text-red-600 hover:text-red-700">Sair</button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between mb-4"><h3 className="text-lg font-semibold text-gray-900">Desafios Disponíveis</h3><span className="text-sm text-green-600 font-semibold">{activeChallenges.length} disponíveis</span></div>
        <div className="space-y-4">
          {activeChallenges.map((challenge) => {
            const daysRemaining = getDaysRemaining(challenge.endDate);
            return (
              <div key={challenge.id} className="bg-white rounded-xl p-5 shadow-md border border-green-100">
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-green-100 p-3 rounded-xl text-3xl">{challenge.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">{challenge.title}</h4>
                        <p className="text-sm text-gray-600 mb-2">{challenge.description}</p>
                      </div>
                      <div className="bg-green-50 px-3 py-2 rounded-lg text-center"><p className="text-sm text-green-600 font-semibold">+{challenge.reward}</p><p className="text-xs text-gray-600">pontos</p></div>
                    </div>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-2"><span>Progresso</span><span className="font-semibold">{challenge.progress}%</span></div>
                  <div className="w-full bg-gray-200 rounded-full h-3"><div className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full" style={{ width: `${challenge.progress}%` }} /></div>
                  {challenge.currentAmount !== undefined && challenge.goalAmount && <p className="text-sm text-gray-600 mt-1">{challenge.currentAmount} de {challenge.goalAmount} árvores plantadas</p>}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1"><Users className="w-4 h-4" />{challenge.participants} participando</span>
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{daysRemaining} dias restantes</span>
                  </div>
                  <button onClick={() => handleJoinChallenge(challenge.id, challenge.title)} className={`px-4 py-2 rounded-lg text-sm transition-colors ${joinedChallenges.includes(challenge.id) ? 'bg-gray-300 text-gray-700' : 'bg-green-500 hover:bg-green-600 text-white'}`}>{joinedChallenges.includes(challenge.id) ? 'Participando ✓' : 'Participar'}</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-5 text-white shadow-lg">
        <div className="flex items-start gap-4">
          <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl"><Target className="w-6 h-6" /></div>
          <div className="flex-1">
            <h4 className="font-bold mb-2">Você é Professor? 👨‍🏫</h4>
            <p className="text-sm text-purple-50 mb-3">Crie desafios personalizados para sua turma e acompanhe o progresso dos alunos em ações ambientais.</p>
            <button onClick={() => setShowCreateModal(true)} className="px-4 py-2 bg-white text-purple-600 hover:bg-purple-50 rounded-lg text-sm transition-colors">Criar Comunidade</button>
          </div>
        </div>
      </div>

      {showJoinModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowJoinModal(false)}>
          <div className="bg-white rounded-2xl p-6 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4"><h3 className="text-xl font-bold text-gray-900">Entrar em Comunidade</h3><button onClick={() => setShowJoinModal(false)}><X className="w-5 h-5 text-gray-500" /></button></div>
            <p className="text-sm text-gray-600 mb-4">Digite o código fornecido pelo professor</p>
            <input type="text" value={communityCode} onChange={(e) => setCommunityCode(e.target.value.toUpperCase())} placeholder="Ex: ECO2024" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 mb-4" autoFocus onKeyDown={(e) => e.key === 'Enter' && handleJoinCommunity()} />
            <button onClick={handleJoinCommunity} className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition-colors">Entrar</button>
          </div>
        </div>
      )}

      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowCreateModal(false)}>
          <div className="bg-white rounded-2xl p-6 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4"><h3 className="text-xl font-bold text-gray-900">Criar Comunidade 👨‍🏫</h3><button onClick={() => setShowCreateModal(false)}><X className="w-5 h-5 text-gray-500" /></button></div>
            <p className="text-sm text-gray-600 mb-4">Crie uma comunidade para sua turma. Um código será gerado automaticamente.</p>
            <input type="text" value={newCommunityName} onChange={(e) => setNewCommunityName(e.target.value)} placeholder="Nome da turma/comunidade" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 mb-4" autoFocus onKeyDown={(e) => e.key === 'Enter' && handleCreateCommunity()} />
            <button onClick={handleCreateCommunity} className="w-full bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-lg font-semibold transition-colors">Criar</button>
          </div>
        </div>
      )}
    </div>
  );
}
