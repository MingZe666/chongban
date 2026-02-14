import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

type PetStore = {
  selectedPetId: string;
  selectedPetName: string;
  setDefaultPet: (petId: string, petName: string) => void;
  clearDefaultPet: () => void;
};

export const usePetStore = create<PetStore>()(
  persist(
    (set) => ({
      selectedPetId: '',
      selectedPetName: '',
      setDefaultPet: (petId, petName) => set({ selectedPetId: petId, selectedPetName: petName }),
      clearDefaultPet: () => set({ selectedPetId: '', selectedPetName: '' }),
    }),
    {
      name: 'chongban-pet-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        selectedPetId: state.selectedPetId,
        selectedPetName: state.selectedPetName,
      }),
    },
  ),
);
