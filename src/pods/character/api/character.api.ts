import { Lookup } from '#common/models';
import axios from 'axios';
import * as apiModel from './index';

const url = `http://localhost:3000/api/character/`;


export const getCharacter = async (id: string): Promise<apiModel.Character> => {
  const response = await fetch(`${url}${id}`);
  const data: apiModel.Character = await response.json();
  return data;
};

export const getGenders = async (): Promise<Lookup[]> => {
  return [
    { id: 'Female', name: 'Female' },
    { id: 'Male', name: 'Male' },
    { id: 'Genderless', name: 'Genderless' },
    { id: 'unknown', name: 'Unknown' },
  ];
};

export const saveCharacter = async (character: apiModel.Character): Promise<boolean> => {
  await axios.put<apiModel.Character>(`${url}${character.id}`, { ...character });
  // TO-DO:  Implementar la funcionalidad PUT. Será aquí
  return true;
};