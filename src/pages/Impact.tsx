import { TrendingUp, Calendar, RotateCcw } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useImpact } from '@/hooks/useImpact';
import { useLanguage } from '@/context/LanguageContext';
import { useMemo } from 'react';
import { toast } from 'sonner';

export default function Impact() {
  const { stats, completed, reset } = useImpact();
  const { t } = useLanguage();

  // Build monthly data from completed challenges
  const monthlyData = useMemo(() => {
    const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    const now = new Date();
    const last6 = Array.from({ length: 6 }).map((_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
      return { key: `${d.getFullYear()}-${d.getMonth()}`, month: months[d.getMonth()], co2: 0, water: 0, trees: 0 };
    });

    completed.forEach((c) => {
      const d = new Date(c.completedAt);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      const slot = last6.find((s) => s.key === key);
      if (!slot) return;
      const text = c.impact.toLowerCase();
      const numMatch = text.match(/(\d+(?:[.,]\d+)?)/);
      const num = numMatch ? parseFloat(numMatch[1].replace(',', '.')) : 0;
      if (text.includes('co₂') || text.includes('co2')) slot.co2 += num || 1;
      if (text.match(/\d+\s*l/i)) slot.water += num;
      if (text.includes('árvore') || text.includes('arvore')) slot.trees += 1;
    });
    return last6;
  }, [completed]);

  // Weekly activity (current week, Mon-Sun)
  const weeklyActivity = useMemo(() => {
    const days = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
    const counts = [0, 0, 0, 0, 0, 0, 0];
    const now = new Date();
    const dayOfWeek = (now.getDay() + 6) % 7; // Mon=0
    const monday = new Date(now);
    monday.setDate(now.getDate() - dayOfWeek);
    monday.setHours(0, 0, 0, 0);

    completed.forEach((c) => {
      const d = new Date(c.completedAt);
      if (d >= monday) {
        const idx = (d.getDay() + 6) % 7;
        counts[idx] += 1;
      }
    });
    return days.map((day, i) => ({ day, actions: counts[i] }));
  }, [completed]);

  const weeklyTotal = weeklyActivity.reduce((sum, d) => sum + d.actions, 0);

  const impactStats = [
    { title: 'CO₂ Reduzido', value: `${stats.co2}kg`, change: stats.co2 > 0 ? 'Em crescimento!' : 'Comece agora!', icon: '🌍', color: 'from-green-500 to-emerald-600', description: 'Complete missões para reduzir CO₂' },
    { title: 'Água Economizada', value: `${stats.water}L`, change: stats.water > 0 ? 'Em crescimento!' : 'Comece agora!', icon: '💧', color: 'from-blue-500 to-cyan-600', description: 'Economize água no dia a dia' },
    { title: 'Árvores Plantadas', value: `${stats.trees}`, change: stats.trees > 0 ? 'Em crescimento!' : 'Comece agora!', icon: '🌱', color: 'from-emerald-500 to-green-600', description: 'Plante sua primeira árvore' },
    { title: 'Resíduos Reciclados', value: `${stats.recycled}kg`, change: stats.recycled > 0 ? 'Em crescimento!' : 'Comece agora!', icon: '♻️', color: 'from-teal-500 to-emerald-600', description: 'Separe e recicle resíduos' },
  ];

  const achievementsList = [
    { title: t('ach.starter.title'), description: t('ach.starter.desc'), icon: '🌱', earned: stats.totalActions >= 1 },
    { title: t('ach.dedicated.title'), description: t('ach.dedicated.desc'), icon: '🔥', earned: stats.totalActions >= 10 },
    { title: t('ach.committed.title'), description: t('ach.committed.desc'), icon: '💪', earned: stats.totalActions >= 25 },
    { title: t('ach.hero.title'), description: t('ach.hero.desc'), icon: '⭐', earned: stats.totalActions >= 50 },
    { title: t('ach.legend.title'), description: t('ach.legend.desc'), icon: '👑', earned: stats.totalActions >= 100 },
    { title: t('ach.water.title'), description: t('ach.water.desc'), icon: '💧', earned: stats.water >= 500 },
    { title: t('ach.trees.title'), description: t('ach.trees.desc'), icon: '🌳', earned: stats.trees >= 10 },
    { title: t('ach.climate.title'), description: t('ach.climate.desc'), icon: '🌍', earned: stats.co2 >= 100 },
    { title: t('ach.recycle.title'), description: t('ach.recycle.desc'), icon: '♻️', earned: stats.recycled >= 50 },
    { title: t('ach.community.title'), description: t('ach.community.desc'), icon: '👥', earned: completed.filter((c) => c.category === 'community').length >= 5 },
  ];

  const earnedCount = achievementsList.filter((a) => a.earned).length;

  // Consecutive days
  const consecutiveDays = useMemo(() => {
    if (completed.length === 0) return 0;
    const dates = new Set(completed.map((c) => new Date(c.completedAt).toDateString()));
    let streak = 0;
    const cur = new Date();
    while (dates.has(cur.toDateString())) {
      streak += 1;
      cur.setDate(cur.getDate() - 1);
    }
    return streak;
  }, [completed]);

  const communityActions = completed.filter((c) => c.category === 'community').length;

  const handleReset = () => {
    if (confirm('Tem certeza que deseja zerar todo o seu impacto registrado?')) {
      reset();
      toast.success('Impacto zerado.');
    }
  };

  return (
    <div className="pb-24 space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-green-900 mb-2">Seu Impacto Ambiental</h2>
          <p className="text-gray-600">Veja como suas ações estão transformando o planeta 🌍</p>
        </div>
        {stats.totalActions > 0 && (
          <button onClick={handleReset} className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-red-600 transition-colors px-2 py-1.5 rounded-lg border border-gray-200 hover:border-red-200">
            <RotateCcw className="w-3.5 h-3.5" />Zerar
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {impactStats.map((stat, index) => (
          <div key={index} className={`bg-gradient-to-br ${stat.color} rounded-xl p-5 text-white shadow-lg`}>
            <div className="flex items-start justify-between mb-3">
              <div><p className="text-sm text-white/80 mb-1">{stat.title}</p><p className="text-3xl font-bold">{stat.value}</p></div>
              <div className="text-4xl">{stat.icon}</div>
            </div>
            <div className="flex items-center gap-2 text-sm bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 mb-2"><TrendingUp className="w-4 h-4" /><span>{stat.change}</span></div>
            <p className="text-xs text-white/80">{stat.description}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <div className="bg-white rounded-xl p-5 shadow-md border border-green-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Progresso Mensal</h3>
            <div className="flex items-center gap-2 text-sm text-gray-600"><Calendar className="w-4 h-4" />Últimos 6 meses</div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Legend />
              <Line type="monotone" dataKey="co2" stroke="#10b981" strokeWidth={3} name="CO₂ (kg)" dot={{ fill: '#10b981', r: 4 }} />
              <Line type="monotone" dataKey="water" stroke="#3b82f6" strokeWidth={3} name="Água (L)" dot={{ fill: '#3b82f6', r: 4 }} />
              <Line type="monotone" dataKey="trees" stroke="#059669" strokeWidth={3} name="Árvores" dot={{ fill: '#059669', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-md border border-green-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Atividade Semanal</h3>
            <span className="text-sm text-green-600 font-semibold">{weeklyTotal} ações esta semana</span>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" stroke="#6b7280" />
              <YAxis stroke="#6b7280" allowDecimals={false} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Bar dataKey="actions" fill="#10b981" radius={[8, 8, 0, 0]} name="Ações" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4"><h3 className="text-lg font-semibold text-gray-900">{t('ach.title')}</h3><span className="text-sm text-gray-600">{earnedCount} {t('ach.of')} {achievementsList.length} {t('ach.unlocked')}</span></div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {achievementsList.map((achievement, index) => (
            <div key={index} className={`rounded-xl p-4 border-2 transition-all ${achievement.earned ? 'bg-gradient-to-br from-yellow-50 to-amber-50 border-yellow-300' : 'bg-gray-50 border-gray-200 opacity-60'}`}>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl mb-3 ${achievement.earned ? 'bg-yellow-200' : 'bg-gray-200'}`}>{achievement.icon}</div>
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{achievement.title}</h4>
              <p className="text-xs text-gray-600">{achievement.description}</p>
              <div className={`mt-2 text-xs ${achievement.earned ? 'text-yellow-700 font-semibold' : 'text-gray-500'}`}>{achievement.earned ? t('ach.statusUnlocked') : t('ach.statusLocked')}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-6 text-white shadow-lg">
        <h3 className="text-xl font-bold mb-3">Resumo do Impacto</h3>
        <div className="space-y-3 bg-white/10 backdrop-blur-sm rounded-lg p-4">
          <div className="flex items-center justify-between"><span className="text-sm">Total de missões completadas</span><span className="font-bold">{stats.totalActions}</span></div>
          <div className="flex items-center justify-between"><span className="text-sm">Dias consecutivos ativos</span><span className="font-bold">{consecutiveDays}</span></div>
          <div className="flex items-center justify-between"><span className="text-sm">Participação em ações coletivas</span><span className="font-bold">{communityActions}</span></div>
          <div className="flex items-center justify-between"><span className="text-sm">Pontos totais</span><span className="font-bold">{stats.totalPoints}</span></div>
        </div>
        <p className="text-sm text-purple-50 mt-4">{stats.totalActions === 0 ? 'Complete sua primeira missão para começar a fazer a diferença!' : `Incrível! Você já completou ${stats.totalActions} ${stats.totalActions === 1 ? 'ação' : 'ações'} pelo planeta. 🌍`}</p>
      </div>
    </div>
  );
}
