import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Plus, School, ChevronLeft, BookOpen } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function OnboardingTeacher() {
  const navigate = useNavigate();
  const { completeOnboarding } = useAuth();
  const [step, setStep] = useState<'intro' | 'create-class'>('intro');
  const [className, setClassName] = useState('');
  const [grade, setGrade] = useState('');
  const [subject, setSubject] = useState('');

  const grades = ['1º Ano','2º Ano','3º Ano','4º Ano','5º Ano','6º Ano','7º Ano','8º Ano','9º Ano','1º Ano EM','2º Ano EM','3º Ano EM'];
  const subjects = ['Ciências','Geografia','Biologia','Química','Física','História','Matemática','Português','Educação Ambiental','Outro'];

  const handleCreateClass = () => {
    if (!className || !grade || !subject) { alert('Por favor, preencha todos os campos'); return; }
    // Gera e salva turma com código válido para alunos entrarem
    const base = className.replace(/\s+/g, '').substring(0, 4).toUpperCase() || 'TURMA';
    const code = `${base}${Math.floor(1000 + Math.random() * 9000)}`;
    const TEACHER_CLASSES_KEY = 'climateEduTeacherClasses';
    try {
      const raw = localStorage.getItem(TEACHER_CLASSES_KEY);
      const list = raw ? JSON.parse(raw) : [];
      list.push({ id: String(Date.now()), className, grade, subject, code, createdAt: new Date().toISOString() });
      localStorage.setItem(TEACHER_CLASSES_KEY, JSON.stringify(list));
    } catch {
      // ignore
    }
    completeOnboarding('teacher', { className, grade, subject, hasCreatedClass: true, code });
    navigate('/teacher');
  };

  const handleSkip = () => { completeOnboarding('teacher', { hasCreatedClass: false }); navigate('/'); };

  if (step === 'intro') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          <button onClick={() => navigate('/onboarding')} className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"><ChevronLeft className="w-5 h-5" />Voltar</button>
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
            <div className="flex items-center justify-center mb-6"><div className="bg-gradient-to-br from-purple-500 to-pink-500 p-4 rounded-2xl text-white"><Users className="w-12 h-12" /></div></div>
            <h1 className="text-2xl font-bold text-center text-green-900 mb-2">Bem-vindo, Professor! 👨‍🏫</h1>
            <p className="text-center text-gray-600 mb-8">Com o Climate Edu você pode criar turmas, acompanhar o progresso dos alunos e promover educação ambiental de forma engajadora.</p>
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4 p-4 bg-purple-50 rounded-lg"><div className="bg-purple-100 p-2 rounded-lg"><Users className="w-5 h-5 text-purple-600" /></div><div><h3 className="font-semibold text-gray-900 mb-1">Gerencie Turmas</h3><p className="text-sm text-gray-600">Crie e organize turmas, adicione alunos e acompanhe o engajamento</p></div></div>
              <div className="flex items-start gap-4 p-4 bg-green-50 rounded-lg"><div className="bg-green-100 p-2 rounded-lg"><BookOpen className="w-5 h-5 text-green-600" /></div><div><h3 className="font-semibold text-gray-900 mb-1">Crie Desafios</h3><p className="text-sm text-gray-600">Personalize missões ambientais para suas turmas</p></div></div>
              <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-lg"><div className="bg-blue-100 p-2 rounded-lg"><School className="w-5 h-5 text-blue-600" /></div><div><h3 className="font-semibold text-gray-900 mb-1">Acompanhe Resultados</h3><p className="text-sm text-gray-600">Veja o impacto ambiental coletivo e individual dos estudantes</p></div></div>
            </div>
            <div className="space-y-3">
              <button onClick={() => setStep('create-class')} className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white py-3 rounded-lg transition-all font-semibold flex items-center justify-center gap-2"><Plus className="w-5 h-5" />Criar Minha Primeira Turma</button>
              <button onClick={handleSkip} className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-lg transition-all font-medium">Fazer isso depois</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <button onClick={() => setStep('intro')} className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"><ChevronLeft className="w-5 h-5" />Voltar</button>
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
          <div className="flex items-center justify-center mb-6"><div className="bg-gradient-to-br from-purple-500 to-pink-500 p-4 rounded-2xl text-white"><Plus className="w-12 h-12" /></div></div>
          <h1 className="text-2xl font-bold text-center text-green-900 mb-2">Criar Nova Turma 📚</h1>
          <p className="text-center text-gray-600 mb-6">Preencha as informações da sua turma</p>
          <form onSubmit={(e) => { e.preventDefault(); handleCreateClass(); }} className="space-y-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-2">Nome da Turma *</label><input type="text" value={className} onChange={(e) => setClassName(e.target.value)} placeholder="Ex: 7º Ano A" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-2">Ano/Série *</label><select value={grade} onChange={(e) => setGrade(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent" required><option value="">Selecione...</option>{grades.map((g) => <option key={g} value={g}>{g}</option>)}</select></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-2">Disciplina *</label><select value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent" required><option value="">Selecione...</option>{subjects.map((s) => <option key={s} value={s}>{s}</option>)}</select></div>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4"><p className="text-sm text-purple-800"><strong>💡 Dica:</strong> Após criar a turma, você receberá um código único que seus alunos poderão usar para entrar.</p></div>
            <div className="space-y-3 pt-2">
              <button type="submit" className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white py-3 rounded-lg transition-all font-semibold">Criar Turma</button>
              <button type="button" onClick={handleSkip} className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-lg transition-all font-medium">Pular por enquanto</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
