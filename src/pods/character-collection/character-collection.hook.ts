import * as React from 'react';
import { CharacterEntityVm } from './character-collection.vm';
import { getCharacterCollectionMock } from './api';
import { mapFromApiToVm } from './character-collection.mapper';
import { mapToCollection } from '#common/mappers';


export const useCharacterCollection = () => {
  // Sobre esta lista filtraremos todos los personajes.
  const [characterCollection, setCharacterCollection] = React.useState<CharacterEntityVm[]>([]);
  // Empieza igual, pero cambia cuando el usuario busca
  const [characterCollectionFiltered, setCharacterCollectionFiltered] = React.useState<CharacterEntityVm[]>([]);
  // El término de búsqueda
  const [searchTerm, setSearchTerm] = React.useState<string>('');

  const loadCharacterCollection = () => {
    getCharacterCollectionMock().then((result) => {
      const mapped = mapToCollection(result, mapFromApiToVm);
      setCharacterCollection(mapped)
      setCharacterCollectionFiltered(mapped)
    }
    );
  };

  const handleSearchTerm = (term: string) => {
    const filtered = characterCollection.filter((character) => {
      return character.name.toLowerCase().includes(term.toLowerCase())
    });
    setCharacterCollectionFiltered(filtered);
    setSearchTerm(term);
  }

  return { loadCharacterCollection, characterCollectionFiltered, searchTerm, handleSearchTerm };
};
