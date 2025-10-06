import { useEffect, useState } from 'react';
import { supabase, Pet, UserPet } from './lib/supabase';
import { PetSelection } from './components/PetSelection';
import { PetCard } from './components/PetCard';
import { Sprout, PawPrint } from 'lucide-react';

function App() {
  const [view, setView] = useState<'my-pets' | 'adopt'>('my-pets');
  const [availablePets, setAvailablePets] = useState<Pet[]>([]);
  const [myPets, setMyPets] = useState<UserPet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    await Promise.all([loadAvailablePets(), loadMyPets()]);
    setLoading(false);
  };

  const loadAvailablePets = async () => {
    const { data, error } = await supabase
      .from('pets')
      .select('*')
      .order('type', { ascending: true });

    if (error) {
      console.error('Error loading pets:', error);
    } else {
      setAvailablePets(data || []);
    }
  };

  const loadMyPets = async () => {
    const { data, error } = await supabase
      .from('user_pets')
      .select('*, pets(*)')
      .order('adopted_at', { ascending: false });

    if (error) {
      console.error('Error loading my pets:', error);
    } else {
      setMyPets(data || []);
    }
  };

  const handleAdopt = async (petId: string, nickname: string) => {
    const { error } = await supabase
      .from('user_pets')
      .insert({
        pet_id: petId,
        nickname,
        health: 100,
        happiness: 100,
        hunger: 100,
      });

    if (error) {
      console.error('Error adopting pet:', error);
    } else {
      await loadMyPets();
      setView('my-pets');
    }
  };

  const handleCare = async (userPetId: string, action: 'feed' | 'water' | 'play') => {
    const pet = myPets.find(p => p.id === userPetId);
    if (!pet) return;

    const updates: Partial<UserPet> = {};

    if (action === 'feed') {
      updates.hunger = Math.min(100, pet.hunger + 20);
      updates.health = Math.min(100, pet.health + 5);
      updates.last_fed = new Date().toISOString();
    } else if (action === 'water') {
      updates.health = Math.min(100, pet.health + 10);
      updates.last_watered = new Date().toISOString();
    } else if (action === 'play') {
      updates.happiness = Math.min(100, pet.happiness + 15);
      updates.last_played = new Date().toISOString();
    }

    const { error } = await supabase
      .from('user_pets')
      .update(updates)
      .eq('id', userPetId);

    if (error) {
      console.error('Error updating pet:', error);
    } else {
      await loadMyPets();
    }
  };

  const handleRelease = async (userPetId: string) => {
    const { error } = await supabase
      .from('user_pets')
      .delete()
      .eq('id', userPetId);

    if (error) {
      console.error('Error releasing pet:', error);
    } else {
      await loadMyPets();
    }
  };

  const animals = availablePets.filter(p => p.type === 'animal');
  const plants = availablePets.filter(p => p.type === 'plant');

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100 flex items-center justify-center">
        <div className="text-2xl text-emerald-700">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-emerald-800 mb-3">Pet & Plant Care</h1>
          <p className="text-xl text-emerald-600">Adopt and nurture your virtual companions</p>
        </header>

        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setView('my-pets')}
            className={`px-8 py-3 rounded-lg font-semibold transition-all ${
              view === 'my-pets'
                ? 'bg-emerald-600 text-white shadow-lg scale-105'
                : 'bg-white text-emerald-700 hover:bg-emerald-50'
            }`}
          >
            My Companions ({myPets.length})
          </button>
          <button
            onClick={() => setView('adopt')}
            className={`px-8 py-3 rounded-lg font-semibold transition-all ${
              view === 'adopt'
                ? 'bg-emerald-600 text-white shadow-lg scale-105'
                : 'bg-white text-emerald-700 hover:bg-emerald-50'
            }`}
          >
            Adopt New
          </button>
        </div>

        {view === 'my-pets' ? (
          <div>
            {myPets.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🏡</div>
                <h2 className="text-2xl font-semibold text-emerald-700 mb-2">No companions yet</h2>
                <p className="text-emerald-600 mb-6">Adopt your first pet or plant to get started!</p>
                <button
                  onClick={() => setView('adopt')}
                  className="px-6 py-3 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
                >
                  Browse Available Companions
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myPets.map(pet => (
                  <PetCard
                    key={pet.id}
                    userPet={pet}
                    onCare={handleCare}
                    onRelease={handleRelease}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <PawPrint className="text-emerald-700" size={28} />
                <h2 className="text-3xl font-bold text-emerald-800">Animals</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {animals.map(pet => (
                  <PetSelection key={pet.id} pet={pet} onAdopt={handleAdopt} />
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sprout className="text-emerald-700" size={28} />
                <h2 className="text-3xl font-bold text-emerald-800">Plants</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {plants.map(pet => (
                  <PetSelection key={pet.id} pet={pet} onAdopt={handleAdopt} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
