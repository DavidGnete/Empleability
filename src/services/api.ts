import { ApiResponse } from '@/types';

//This is the API where I call All the pictures of rick and Morty
export async function getCharacters(): Promise<ApiResponse> {
  const response = await fetch("https://rickandmortyapi.com/api/character");
  if (!response.ok) {
    throw new Error('Failed to fetch characters');
  }
  const data: ApiResponse = await response.json();
  return data;
}
