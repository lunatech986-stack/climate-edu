import { X, Camera, Upload } from 'lucide-react';
import { useState } from 'react';

interface ChallengeModalProps {
  isOpen: boolean;
  onClose: () => void;
  challenge: { id: number | string; title: string; points: number; impact: string; icon: string | React.ComponentType<{ className?: string }> };
  onChallengeCompleted: () => void;
}

export function ChallengeModal({ isOpen, onClose, challenge, onChallengeCompleted }: ChallengeModalProps) {
  const [photo, setPhoto] = useState<File | null>(null);
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) setPhoto(e.target.files[0]);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    onChallengeCompleted();
    onClose();
    setPhoto(null);
    setDescription('');
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Completar Desafio</h2>
            <p className="text-sm text-gray-600 mt-1">Registre sua conquista</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="text-4xl">
                {typeof challenge.icon === 'string'
                  ? challenge.icon
                  : (() => { const Icon = challenge.icon; return <Icon className="w-10 h-10 text-green-600" />; })()}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{challenge.title}</h3>
                <p className="text-sm text-green-600 font-semibold">+{challenge.points} pontos</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600 bg-white/60 rounded-lg px-3 py-2">
              <span className="font-semibold">Impacto:</span>
              <span>{challenge.impact}</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Foto Comprovante *</label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-green-500 transition-colors cursor-pointer">
              <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" id="photo-upload" />
              <label htmlFor="photo-upload" className="cursor-pointer">
                {photo ? (
                  <div className="space-y-2">
                    <div className="text-green-600">
                      <Upload className="w-12 h-12 mx-auto mb-2" />
                      <p className="font-semibold">Foto carregada!</p>
                      <p className="text-sm text-gray-600">{photo.name}</p>
                    </div>
                    <button type="button" onClick={(e) => { e.preventDefault(); setPhoto(null); }} className="text-sm text-red-600 hover:text-red-700">Remover foto</button>
                  </div>
                ) : (
                  <div>
                    <Camera className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm font-semibold text-gray-700">Clique para adicionar foto</p>
                    <p className="text-xs text-gray-500 mt-1">PNG, JPG até 10MB</p>
                  </div>
                )}
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Descrição (opcional)</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Conte-nos sobre sua experiência..." className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none" rows={4} />
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex gap-3">
              <div className="text-xl">ℹ️</div>
              <div>
                <p className="text-sm text-blue-900 font-semibold mb-1">Validação de Missão</p>
                <p className="text-sm text-blue-700">Sua foto será revisada pelo professor. Após aprovação, os pontos serão creditados automaticamente.</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={onClose} className="flex-1 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold transition-colors">Cancelar</button>
            <button onClick={handleSubmit} disabled={!photo || isSubmitting} className="flex-1 px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Enviando...
                </span>
              ) : 'Enviar Comprovante'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
