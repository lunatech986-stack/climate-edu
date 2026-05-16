import { X, Target, TrendingUp, Users } from 'lucide-react';

interface ChallengeDetailsModalProps {
  isOpen?: boolean;
  onClose: () => void;
  challenge: { id: number; title: string; points: number; impact: string; icon: string; category: string };
}

export function ChallengeDetailsModal({ isOpen = true, onClose, challenge }: ChallengeDetailsModalProps) {
  if (!isOpen) return null;

  const categoryDescriptions: Record<string, { title: string; description: string; tips: string[] }> = {
    pollution: {
      title: 'Transporte Sustentável',
      description: 'Escolher formas de locomoção que reduzem a emissão de CO₂ ajuda a combater as mudanças climáticas e melhora a qualidade do ar.',
      tips: ['Use bicicleta ou vá a pé sempre que possível', 'Planeje sua rota com antecedência', 'Use transporte público quando necessário', 'Combine caronas com amigos'],
    },
    water: {
      title: 'Conservação de Água',
      description: 'A água é um recurso precioso e limitado. Economizar água ajuda a preservar este recurso vital para as futuras gerações.',
      tips: ['Tome banhos mais curtos (5-10 minutos)', 'Feche a torneira ao escovar os dentes', 'Reutilize água sempre que possível', 'Conserte vazamentos imediatamente'],
    },
    recycle: {
      title: 'Redução de Resíduos',
      description: 'Evitar o uso de plástico descartável reduz a poluição dos oceanos e a produção de resíduos.',
      tips: ['Use garrafas e canecas reutilizáveis', 'Leve sua própria sacola ao fazer compras', 'Evite embalagens desnecessárias', 'Escolha produtos com menos plástico'],
    },
  };

  const info = categoryDescriptions[challenge.category] || categoryDescriptions.water;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-6 text-white rounded-t-2xl">
            <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition-colors">
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-4 mb-4">
              <div className="text-6xl">{challenge.icon}</div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2">{challenge.title}</h2>
                <div className="flex items-center gap-3 text-green-50">
                  <span className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                    <Target className="w-4 h-4" />+{challenge.points} pontos
                  </span>
                  <span className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                    <TrendingUp className="w-4 h-4" />{challenge.impact}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">{info.title}</h3>
            <p className="text-gray-700 leading-relaxed">{info.description}</p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">💡 Dicas para Completar</h3>
            <div className="space-y-3">
              {info.tips.map((tip, index) => (
                <div key={index} className="flex items-start gap-3 bg-green-50 rounded-lg p-3">
                  <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">{index + 1}</div>
                  <p className="text-gray-700 text-sm">{tip}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-200">
            <h3 className="text-lg font-bold text-gray-900 mb-3">📊 Estatísticas</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">156</div>
                <div className="text-xs text-gray-600">Estudantes completaram</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-pink-600">892</div>
                <div className="text-xs text-gray-600">Vezes realizada</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">4.8</div>
                <div className="text-xs text-gray-600">Avaliação média</div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex gap-3">
              <Users className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-blue-900 font-semibold mb-1">Desafio Popular</p>
                <p className="text-sm text-blue-700">Esta é uma das missões favoritas da comunidade!</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={onClose} className="flex-1 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold transition-colors">Fechar</button>
            <button onClick={onClose} className="flex-1 px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-semibold transition-colors">Aceitar Desafio</button>
          </div>
        </div>
      </div>
    </div>
  );
}
