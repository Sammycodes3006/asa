import React from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { PETS, SHOP_ITEMS, getEvolutionStage, getEvolutionName } from '../data/gameData';
import { Sparkles, ShoppingBag, Check, Lock, Coins } from 'lucide-react';

export default function PetDisplay() {
  const { state, selectPet, purchaseItem, unlockPet } = useGame();
  const { pet, inventory, progress, achievements } = state;
  const evolutionStage = getEvolutionStage(progress.xp);

  const unlockedPets = inventory.items.filter(i => i.type === 'pet');
  const ownedItems = inventory.items.filter(i => i.type === 'accessory');

  const canUnlockPet = (petItem) => {
    return inventory.coins >= petItem.basePrice && !unlockedPets.some(p => p.id === petItem.id);
  };

  const isPetOwned = (petId) => {
    return unlockedPets.some(p => p.id === petId) || PETS[0].id === petId;
  };

  return (
    <div className="p-4">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-heading font-bold mb-2">Spirit Companions</h1>
        <p className="text-slate-400">Unlock and evolve your spirit animal</p>
      </div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-surface rounded-3xl p-6 mb-6 text-center"
      >
        <div className="relative inline-block mb-4">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-9xl"
          >
            {PETS.find(p => p.id === pet.type)?.emoji || PETS[0].emoji}
          </motion.div>
          {pet.accessories.includes('head') && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 left-1/2 -translate-x-1/2 text-4xl"
            >
              👑
            </motion.span>
          )}
          {pet.accessories.includes('back') && (
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute top-1/2 -right-4 text-3xl"
            >
              🪽
            </motion.span>
          )}
        </div>

        <h2 className="text-xl font-heading font-bold">
          {getEvolutionName(evolutionStage)} {PETS.find(p => p.id === pet.type)?.name || 'Spirit Fox'}
        </h2>
        <p className="text-slate-400 text-sm mb-4">
          {evolutionStage === 1 && 'Your companion is just beginning their journey!'}
          {evolutionStage === 2 && 'Growing stronger through your practice!'}
          {evolutionStage === 3 && 'Fully evolved and radiating power!'}
        </p>

        <div className="flex justify-center gap-4">
          <div className="bg-background px-4 py-2 rounded-xl">
            <p className="text-xs text-slate-400">Evolution</p>
            <p className="font-mono font-bold text-purple-400">{evolutionStage}/3</p>
          </div>
          <div className="bg-background px-4 py-2 rounded-xl">
            <p className="text-xs text-slate-400">Accessories</p>
            <p className="font-mono font-bold text-amber-400">{pet.accessories.length}</p>
          </div>
        </div>

        <div className="mt-4 flex justify-center gap-2">
          {[1, 2, 3].map(stage => (
            <div
              key={stage}
              className={`w-8 h-2 rounded-full ${
                evolutionStage >= stage ? 'bg-gradient-to-r from-primary to-purple-500' : 'bg-slate-600'
              }`}
            />
          ))}
        </div>
      </motion.div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-heading font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-400" /> Unlock Pets
          </h2>
          <div className="flex items-center gap-1 bg-surface px-3 py-1 rounded-full">
            <Coins className="w-4 h-4 text-amber-400" />
            <span className="font-mono text-sm">{inventory.coins}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {PETS.map((petItem) => {
            const owned = isPetOwned(petItem.id);
            const canAfford = canUnlockPet(petItem);
            const selected = pet.type === petItem.id;

            return (
              <motion.div
                key={petItem.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`p-4 rounded-2xl border-2 transition-all ${
                  selected
                    ? 'bg-primary/20 border-primary'
                    : owned
                      ? 'bg-surface border-surfaceLight'
                      : 'bg-surface/50 border-surfaceLight opacity-70'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`text-4xl ${!owned && 'grayscale opacity-50'}`}>
                    {petItem.emoji}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading font-bold">{petItem.name}</h3>
                    <p className="text-sm text-slate-400">{petItem.description}</p>
                  </div>
                  {owned ? (
                    <button
                      onClick={() => selectPet(petItem.id)}
                      className={`px-4 py-2 rounded-xl font-medium transition-all ${
                        selected
                          ? 'bg-primary text-white'
                          : 'bg-surfaceLight text-slate-300 hover:bg-slate-500'
                      }`}
                    >
                      {selected ? 'Active' : 'Select'}
                    </button>
                  ) : (
                    <button
                      onClick={() => unlockPet(petItem)}
                      disabled={!canAfford}
                      className={`px-4 py-2 rounded-xl font-medium flex items-center gap-2 ${
                        canAfford
                          ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white'
                          : 'bg-slate-600 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <Coins className="w-4 h-4" />
                      {petItem.basePrice}
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="font-heading font-bold flex items-center gap-2 mb-3">
          <ShoppingBag className="w-5 h-5 text-pink-400" /> Accessories Shop
        </h2>

        <div className="grid grid-cols-2 gap-3">
          {SHOP_ITEMS.filter(item => item.type === 'accessory').map((item) => {
            const owned = ownedItems.some(i => i.id === item.id);
            const canAfford = inventory.coins >= item.price;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`p-4 rounded-2xl text-center ${
                  owned ? 'bg-green-500/20 border-2 border-green-500/50' : 'bg-surface'
                }`}
              >
                <div className={`text-4xl mb-2 ${owned && 'grayscale'}`}>{item.emoji}</div>
                <h4 className="font-medium text-sm mb-1">{item.name}</h4>
                {owned ? (
                  <span className="text-xs text-green-400 flex items-center justify-center gap-1">
                    <Check className="w-3 h-3" /> Owned
                  </span>
                ) : (
                  <button
                    onClick={() => purchaseItem(item)}
                    disabled={!canAfford}
                    className={`text-xs px-3 py-1 rounded-full flex items-center justify-center gap-1 mx-auto ${
                      canAfford
                        ? 'bg-amber-500 text-white'
                        : 'bg-slate-600 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    <Coins className="w-3 h-3" /> {item.price}
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
