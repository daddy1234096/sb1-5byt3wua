import { UserPet } from '../lib/supabase';
import { Heart, Drumstick, Droplets, Sparkles, Trash2 } from 'lucide-react';
import { useState } from 'react';

interface PetCardProps {
  userPet: UserPet;
  onCare: (userPetId: string, action: 'feed' | 'water' | 'play') => void;
  onRelease: (userPetId: string) => void;
}

export function PetCard({ userPet, onCare, onRelease }: PetCardProps) {
  const [showConfirm, setShowConfirm] = useState(false);
  const pet = userPet.pets;

  if (!pet) return null;

  const getStatColor = (value: number) => {
    if (value >= 70) return 'bg-emerald-500';
    if (value >= 40) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  const getStatTextColor = (value: number) => {
    if (value >= 70) return 'text-emerald-700';
    if (value >= 40) return 'text-amber-700';
    return 'text-rose-700';
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
        <div className="bg-gradient-to-br from-emerald-100 to-teal-100 p-6 text-center">
          <div className="text-7xl mb-3">{pet.icon}</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-1">{userPet.nickname}</h3>
          <p className="text-sm text-gray-600">{pet.name}</p>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium text-gray-700">Health</span>
              <span className={`text-sm font-bold ${getStatTextColor(userPet.health)}`}>
                {userPet.health}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className={`h-full transition-all ${getStatColor(userPet.health)}`}
                style={{ width: `${userPet.health}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium text-gray-700">Happiness</span>
              <span className={`text-sm font-bold ${getStatTextColor(userPet.happiness)}`}>
                {userPet.happiness}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className={`h-full transition-all ${getStatColor(userPet.happiness)}`}
                style={{ width: `${userPet.happiness}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium text-gray-700">Hunger</span>
              <span className={`text-sm font-bold ${getStatTextColor(userPet.hunger)}`}>
                {userPet.hunger}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className={`h-full transition-all ${getStatColor(userPet.hunger)}`}
                style={{ width: `${userPet.hunger}%` }}
              />
            </div>
          </div>

          <div className="pt-4 space-y-2">
            <button
              onClick={() => onCare(userPet.id, 'feed')}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors"
            >
              <Drumstick size={20} />
              Feed
            </button>

            <button
              onClick={() => onCare(userPet.id, 'water')}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
            >
              <Droplets size={20} />
              Water
            </button>

            {pet.type === 'animal' && (
              <button
                onClick={() => onCare(userPet.id, 'play')}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-pink-500 text-white rounded-lg font-semibold hover:bg-pink-600 transition-colors"
              >
                <Sparkles size={20} />
                Play
              </button>
            )}

            <button
              onClick={() => setShowConfirm(true)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 text-gray-600 rounded-lg font-medium hover:bg-gray-200 transition-colors mt-4"
            >
              <Trash2 size={18} />
              Release
            </button>
          </div>
        </div>
      </div>

      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">{pet.icon}</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Release {userPet.nickname}?</h2>
              <p className="text-gray-600">
                Are you sure you want to release {userPet.nickname}? This action cannot be undone.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                Keep
              </button>
              <button
                onClick={() => {
                  onRelease(userPet.id);
                  setShowConfirm(false);
                }}
                className="flex-1 px-6 py-3 bg-rose-600 text-white rounded-lg font-semibold hover:bg-rose-700 transition-colors"
              >
                Release
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
