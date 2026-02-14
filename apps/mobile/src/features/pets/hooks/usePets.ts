import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createPet, CreatePetInput, deletePet, listPets } from '../api';

export function usePets(token: string) {
  const queryClient = useQueryClient();

  const petsQuery = useQuery({
    queryKey: ['pets', token],
    queryFn: () => listPets(token),
    enabled: Boolean(token),
  });

  const createPetMutation = useMutation({
    mutationFn: (payload: CreatePetInput) => createPet(token, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['pets', token] });
    },
  });

  const deletePetMutation = useMutation({
    mutationFn: (petId: string) => deletePet(token, petId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['pets', token] });
    },
  });

  return {
    pets: petsQuery.data || [],
    loadingPets: petsQuery.isLoading || petsQuery.isFetching,
    refetchPets: petsQuery.refetch,
    createPetAsync: createPetMutation.mutateAsync,
    creatingPet: createPetMutation.isPending,
    deletePetAsync: deletePetMutation.mutateAsync,
    deletingPet: deletePetMutation.isPending,
  };
}
