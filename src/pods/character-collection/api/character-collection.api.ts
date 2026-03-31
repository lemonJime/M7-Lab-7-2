import axios from 'axios';
import * as apiModel from './index'


const url = 'http://localhost:3000/api/character';


export const getCharacterCollectionMock = async (): Promise<apiModel.Result[]> => {
  const { data } = await axios.get<apiModel.CharacterEntityApi>(url);
  return data.results;
}

export const deleteCharacter = async (id: number): Promise<boolean> => {
  console.log('deleteCharacter', id);
  return true;
};
