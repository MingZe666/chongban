import { request } from '../../services/http';

export type Pet = {
  id: string;
  name: string;
  breed?: string;
  weight?: number;
};

export type CreatePetInput = {
  name: string;
  breed?: string;
  birthday?: string;
  gender?: string;
  weight?: number;
};

export async function listPets(token: string) {
  return request<Pet[]>('/pets', {
    method: 'GET',
    token,
  });
}

export async function createPet(token: string, body: CreatePetInput) {
  return request<Pet>('/pets', {
    method: 'POST',
    token,
    body,
  });
}

export async function deletePet(token: string, petId: string) {
  return request(`/pets/${petId}`, {
    method: 'DELETE',
    token,
  });
}
