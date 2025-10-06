import { useState } from 'react';
import { Pet } from '../lib/supabase';
import { Heart } from 'lucide-react';

interface PetSelectionProps {
  pet: Pet;
  onAdopt: (petId: string, nickname: string) => void;
}

export function PetSelection({ pet, onAdopt }: PetSelectionProps) {
  const [showModal, setShowModal] = useState(false);
  const [nickname, setNickname] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nickname.trim()) {
      onAdopt(pet.id, nickname.trim());
      setNickname('');
      setShowModal(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all hover:scale-105 text-center"
      >
        <div className="text-6xl mb-3">{pet.icon}</div>
        <h3 className="font-bold text-lg text-gray-800 mb-1">{pet.name}</h3>
        <p className="text-sm text-gray-600 mb-3">{pet.description}</p>
        <div className="flex items-center justify-center gap-1 text-emerald-600 font-semibold">
          <Heart size={16} />
          <span>Adopt</span>
        </div>
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="text-center mb-6">
              <div className="text-7xl mb-4">{pet.icon}</div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Adopt {pet.name}</h2>
              <p className="text-gray-600">{pet.description}</p>
            </div>

            <form onSubmit={handleSubmit}>
              <label className="block mb-4">
                <span className="text-gray-700 font-semibold mb-2 block">
                  Give your {pet.name.toLowerCase()} a name:
                </span>
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder={`e.g., ${pet.name === 'Dog' ? 'Buddy' : pet.name === 'Cat' ? 'Whiskers' : pet.name === 'Succulent' ? 'Spike' : 'Lucky'}`}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none text-lg"
                  autoFocus
                  required
                />
              </label>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setNickname('');
                  }}
                  className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
                >
                  Adopt
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
