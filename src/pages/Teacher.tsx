import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Copy, Users, BookOpen, Award, Plus, X } from 'lucide-react';
import { toast } from 'sonner';

interface TeacherClass {
  id: string;
  className: string;
  grade: string;
  subject: string;
  code: string;
  createdAt: string;
}

const TEACHER_CLASSES_KEY = 'climateEduTeacherClasses';

function loadClasses(): TeacherClass[] {
  try {
    const raw = localStorage.getItem(TEACHER_CLASSES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function generateCode(name: string) {
  const base = name.replace(/\s+/g, '').substring(0, 4).toUpperCase() || 'TURMA';
  const num = Math.floor(1000 + Math.random() * 9000);
  return `${base}${num}`;
}

export default function Teacher() {
  const { user } = useAuth();
  const [classes, setClasses] = useState<TeacherClass[]>(() => loadClasses());
  const [showCreate, setShowCreate] = useState(false);
  const [newClassName, setNewClassName] = useState('');
  const [newGrade, setNewGrade] = useState('');
  const [newSubject, setNewSubject] = useState('');

  // Sincroniza turma criada no onboarding (se existir e ainda não estiver na lista)
  useEffect(() => {
    if (user?.teacherData?.hasCreatedClass && user.teacherData.className) {
      const current = loadClasses();
      const exists = current.some((c) => c.className === user.teacherData?.className);
      if (!exists) {
        const newClass: TeacherClass = {
          id: String(Date.now()),
          className: user.teacherData.className,
          grade: user.teacherData.grade || '',
          subject: user.teacherData.subject || '',
          code: generateCode(user.teacherData.className),
          createdAt: new Date().toISOString(),
        };
        const updated = [...current, newClass];
        localStorage.setItem(TEACHER_CLASSES_KEY, JSON.stringify(updated));
        setClasses(updated);
      }
    }
  }, [user]);

  const handleCreate = () => {
    if (!newClassName.trim() || !newGrade.trim() || !newSubject.trim()) {
      toast.error('Preencha todos os campos');
      return;
    }
    const newClass: TeacherClass = {
      id: String(Date.now()),
      className: newClassName.trim(),
      grade: newGrade.trim(),
      subject: newSubject.trim(),
      code: generateCode(newClassName),
      createdAt: new Date().toISOString(),
    };
    const updated = [...classes, newClass];
    localStorage.setItem(TEACHER_CLASSES_KEY, JSON.stringify(updated));
    setClasses(updated);
    toast.success(`Turma "${newClass.className}" criada! Código: ${newClass.code}`);
    setNewClassName('');
    setNewGrade('');
    setNewSubject('');
    setShowCreate(false);
  };

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success(`Código ${code} copiado!`);
  };

  const handleDelete = (id: string) => {
    const updated = classes.filter((c) => c.id !== id);
    localStorage.setItem(TEACHER_CLASSES_KEY, JSON.stringify(updated));
    setClasses(updated);
    toast.success('Turma removida');
  };

  return (
    <div className="pb-24 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-green-900 mb-2">Painel do Professor 👨‍🏫</h2>
        <p className="text-gray-600">Gerencie suas turmas e códigos de acesso</p>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-5 text-white shadow-lg">
        <div className="flex items-center gap-4">
          <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full text-4xl">🧑‍🏫</div>
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-1">{user?.name || 'Professor(a)'}</h3>
            <p className="text-purple-50 text-sm">{user?.school || 'Escola'} • {classes.length} turma(s)</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-xl p-4 shadow-md border border-green-100 text-center">
          <Users className="w-6 h-6 text-purple-500 mx-auto mb-1" />
          <p className="text-2xl font-bold text-gray-900">{classes.length}</p>
          <p className="text-xs text-gray-600">Turmas</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-md border border-green-100 text-center">
          <BookOpen className="w-6 h-6 text-blue-500 mx-auto mb-1" />
          <p className="text-2xl font-bold text-gray-900">0</p>
          <p className="text-xs text-gray-600">Desafios</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-md border border-green-100 text-center">
          <Award className="w-6 h-6 text-yellow-500 mx-auto mb-1" />
          <p className="text-2xl font-bold text-gray-900">0</p>
          <p className="text-xs text-gray-600">Alunos</p>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900">Minhas Turmas</h3>
          <button
            onClick={() => setShowCreate(true)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg text-sm transition-colors"
          >
            <Plus className="w-4 h-4" /> Nova Turma
          </button>
        </div>

        {classes.length === 0 ? (
          <div className="bg-white rounded-xl p-8 shadow-md border border-green-100 text-center">
            <div className="text-4xl mb-3">📚</div>
            <h4 className="font-semibold text-gray-900 mb-2">Nenhuma turma criada</h4>
            <p className="text-sm text-gray-600 mb-4">Crie sua primeira turma para gerar um código de acesso para os alunos.</p>
            <button
              onClick={() => setShowCreate(true)}
              className="px-6 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg text-sm transition-colors"
            >
              Criar Turma
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {classes.map((c) => (
              <div key={c.id} className="bg-white rounded-xl p-4 shadow-md border border-green-100">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">{c.className}</h4>
                    <p className="text-xs text-gray-600">{c.grade} • {c.subject}</p>
                  </div>
                  <button onClick={() => handleDelete(c.id)} className="text-sm text-red-600 hover:text-red-700">Excluir</button>
                </div>
                <div className="flex items-center justify-between gap-3 bg-purple-50 rounded-lg p-3">
                  <div>
                    <p className="text-xs text-purple-700 mb-0.5">Código de acesso</p>
                    <p className="text-lg font-bold text-purple-900 tracking-wider">{c.code}</p>
                  </div>
                  <button
                    onClick={() => handleCopy(c.code)}
                    className="flex items-center gap-2 px-3 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg text-sm"
                  >
                    <Copy className="w-4 h-4" /> Copiar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-900 font-semibold mb-1">💡 Compartilhe o código</p>
        <p className="text-sm text-blue-700">Envie o código gerado para seus alunos. Eles podem usá-lo na aba "Comunidade" para entrar na turma.</p>
      </div>

      {showCreate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowCreate(false)}>
          <div className="bg-white rounded-2xl p-6 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Nova Turma 📚</h3>
              <button onClick={() => setShowCreate(false)}><X className="w-5 h-5 text-gray-500" /></button>
            </div>
            <div className="space-y-3">
              <input
                value={newClassName}
                onChange={(e) => setNewClassName(e.target.value)}
                placeholder="Nome da turma (ex: 7º Ano A)"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                autoFocus
              />
              <input
                value={newGrade}
                onChange={(e) => setNewGrade(e.target.value)}
                placeholder="Ano/Série"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <input
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                placeholder="Disciplina"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                onClick={handleCreate}
                className="w-full bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-lg font-semibold transition-colors"
              >
                Criar e gerar código
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
