import { useMemo, useState } from 'react';
import { Trophy, Medal, Crown, TrendingUp, TrendingDown, Users, School } from 'lucide-react';
import { toast } from 'sonner';
import { useImpact } from '@/hooks/useImpact';
import { useAuth } from '@/context/AuthContext';

export default function Ranking() {
  const [selectedTab, setSelectedTab] = useState<'students' | 'schools'>('students');
  const { stats, completed } = useImpact();
  const { user } = useAuth();

  // Estudantes simulados + usuário atual com pontos reais. Reordenado por pontos.
  const studentRanking = useMemo(() => {
    const baseStudents = [
      { name: 'Maria Silva', school: 'Escola Verde', points: 850, trend: 'same', avatar: '👩' },
      { name: 'João Santos', school: 'Colégio Ambiental', points: 720, trend: 'same', avatar: '👨' },
      { name: 'Ana Costa', school: 'Instituto Sustentável', points: 640, trend: 'same', avatar: '👧' },
      { name: 'Pedro Oliveira', school: 'Escola Verde', points: 510, trend: 'same', avatar: '🧑' },
      { name: 'Lucas Ferreira', school: 'Colégio Ambiental', points: 380, trend: 'same', avatar: '👦' },
      { name: 'Beatriz Lima', school: 'Escola Verde', points: 250, trend: 'same', avatar: '👩‍🦰' },
      { name: 'Rafael Mendes', school: 'Colégio Planeta', points: 180, trend: 'same', avatar: '🧒' },
      { name: 'Júlia Rocha', school: 'Escola Ecológica', points: 90, trend: 'same', avatar: '👧' },
    ];

    const me = {
      name: user?.name || 'Você',
      school: user?.school || 'Escola Verde',
      points: stats.totalPoints,
      avatar: user?.avatar || '😊',
      isCurrentUser: true,
    };

    const all = [...baseStudents.map((s) => ({ ...s, isCurrentUser: false })), me];
    all.sort((a, b) => b.points - a.points);

    // calcula tendência simples baseado em pontos
    return all.map((s, idx) => ({
      ...s,
      rank: idx + 1,
      trend: s.isCurrentUser ? (s.points > 0 ? 'up' : 'same') : 'same',
    }));
  }, [stats.totalPoints, user]);

  const myRank = studentRanking.find((s) => (s as any).isCurrentUser)?.rank ?? studentRanking.length;

  const schoolRanking = [
    { rank: 1, name: 'Escola Verde', city: 'São Paulo - SP', totalPoints: 0, students: 156, trend: 'same', icon: '🏫' },
    { rank: 2, name: 'Colégio Ambiental', city: 'Rio de Janeiro - RJ', totalPoints: 0, students: 142, trend: 'same', icon: '🏫' },
    { rank: 3, name: 'Instituto Sustentável', city: 'Belo Horizonte - MG', totalPoints: 0, students: 128, trend: 'same', icon: '🏫' },
    { rank: 4, name: 'Escola Ecológica', city: 'Curitiba - PR', totalPoints: 0, students: 134, trend: 'same', icon: '🏫' },
    { rank: 5, name: 'Colégio Planeta', city: 'Porto Alegre - RS', totalPoints: 0, students: 119, trend: 'same', icon: '🏫' },
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2: return <Medal className="w-6 h-6 text-gray-400" />;
      case 3: return <Medal className="w-6 h-6 text-amber-600" />;
      default: return <span className="text-lg font-bold text-gray-600">#{rank}</span>;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-red-600" />;
      default: return <span className="text-gray-400">─</span>;
    }
  };

  return (
    <div className="pb-24 space-y-6">
      <div><h2 className="text-2xl font-bold text-green-900 mb-2">Ranking</h2><p className="text-gray-600">Compare seu progresso com outros estudantes e escolas 🏆</p></div>

      <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-5 text-white shadow-lg">
        <div className="flex items-center justify-between mb-3">
          <div><p className="text-sm text-green-50 mb-1">Sua Posição</p><p className="text-4xl font-bold">#{myRank}</p></div>
          <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl text-4xl">{user?.avatar || '😊'}</div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3"><p className="text-xs text-green-50 mb-1">Missões Completas</p><p className="text-xl font-bold">{completed.length}</p></div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3"><p className="text-xs text-green-50 mb-1">Total de Pontos</p><p className="text-xl font-bold">{stats.totalPoints}</p></div>
        </div>
        <div className="flex items-center gap-2 mt-3 text-sm"><span>Complete missões para subir no ranking!</span></div>
      </div>

      <div className="flex gap-2 bg-white rounded-xl p-1 shadow-md border border-green-100">
        <button onClick={() => setSelectedTab('students')} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg transition-all ${selectedTab === 'students' ? 'bg-green-500 text-white' : 'text-gray-600 hover:bg-gray-50'}`}><Users className="w-5 h-5" />Estudantes</button>
        <button onClick={() => setSelectedTab('schools')} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg transition-all ${selectedTab === 'schools' ? 'bg-green-500 text-white' : 'text-gray-600 hover:bg-gray-50'}`}><School className="w-5 h-5" />Escolas</button>
      </div>

      {selectedTab === 'students' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-2"><h3 className="text-lg font-semibold text-gray-900">Top Estudantes</h3><span className="text-sm text-gray-600">Brasil • Abril 2026</span></div>
          {studentRanking.map((student) => (
            <div key={student.rank} className={`rounded-xl p-4 transition-all ${student.isCurrentUser ? 'bg-gradient-to-r from-green-100 to-emerald-100 border-2 border-green-500 shadow-md' : 'bg-white border border-green-100 shadow-md hover:shadow-lg'}`}>
              <div className="flex items-center gap-4">
                <div className="w-12 flex items-center justify-center">{getRankIcon(student.rank)}</div>
                <div className={`text-3xl ${student.rank <= 3 ? 'scale-110' : ''}`}>{student.avatar}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold text-gray-900">{student.name}</h4>
                    {student.isCurrentUser && <span className="bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">Você</span>}
                  </div>
                  <p className="text-sm text-gray-600">{student.school}</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-green-600">{student.points}</p>
                  <div className="flex items-center gap-1 justify-end">{getTrendIcon(student.trend)}</div>
                </div>
              </div>
            </div>
          ))}
          <button onClick={() => toast.info('Em breve: lista completa de estudantes!')} className="w-full py-3 bg-white hover:bg-gray-50 text-green-600 border border-green-200 rounded-xl transition-colors">Ver mais estudantes</button>
        </div>
      )}

      {selectedTab === 'schools' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-2"><h3 className="text-lg font-semibold text-gray-900">Top Escolas</h3><span className="text-sm text-gray-600">Brasil • Abril 2026</span></div>
          {schoolRanking.map((school) => (
            <div key={school.rank} className="bg-white rounded-xl p-4 shadow-md border border-green-100 hover:shadow-lg transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 flex items-center justify-center">{getRankIcon(school.rank)}</div>
                <div className={`text-3xl ${school.rank <= 3 ? 'scale-110' : ''}`}>{school.icon}</div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-1">{school.name}</h4>
                  <p className="text-sm text-gray-600 mb-1">{school.city}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-600"><span className="flex items-center gap-1"><Users className="w-3 h-3" />{school.students} alunos</span></div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-green-600">{school.totalPoints}</p>
                  <p className="text-xs text-gray-500">pontos</p>
                  <div className="flex items-center gap-1 justify-end mt-1">{getTrendIcon(school.trend)}</div>
                </div>
              </div>
            </div>
          ))}
          <button onClick={() => toast.info('Em breve: lista completa de escolas!')} className="w-full py-3 bg-white hover:bg-gray-50 text-green-600 border border-green-200 rounded-xl transition-colors">Ver mais escolas</button>
        </div>
      )}

      <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-5 text-white shadow-lg">
        <div className="flex items-start gap-4">
          <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl"><Trophy className="w-6 h-6" /></div>
          <div className="flex-1">
            <h4 className="font-bold mb-2">Desafio do Mês 🏆</h4>
            <p className="text-sm text-purple-50 mb-3">Os 10 primeiros colocados ganham medalhas especiais e reconhecimento na plataforma!</p>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2 inline-block"><p className="text-sm">Termina em: <span className="font-bold">30 dias</span></p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
