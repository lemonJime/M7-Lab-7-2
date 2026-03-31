import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import * as api from './api';
import { createEmptyCharacter, Character } from './character.vm';
import { mapCharacterFromApiToVm, mapCharacterFromVmToApi } from './character.mappers';
import { Lookup } from '#common/models';
import { CharacterComponent } from './character.component';

export const CharacterContainer: React.FunctionComponent = (props) => {
  const [character, setCharacter] = React.useState<Character>(createEmptyCharacter()); 
  const [genders, setGenders] = React.useState<Lookup[]>([]);  
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const handleLoadCharactersCollection = async () => {
    const apiGenders = await api.getGenders(); 
    setGenders(apiGenders);
  };

  const handleLoadCharacter = async () => {
    const apiCharacter = await api.getCharacter(id); 
    setCharacter(mapCharacterFromApiToVm(apiCharacter));
  };

  React.useEffect(() => {
    if (id) {
      handleLoadCharacter();
    }
    handleLoadCharactersCollection();
  }, []);

  const handleSave = async (character: Character) => {
    const apiCharacter = mapCharacterFromVmToApi(character);
    console.log(`¿Qué estoy recibiendo de apiCharacter en handleSave? ${ JSON.stringify(apiCharacter)}`);

    const success = await api.saveCharacter(apiCharacter);
    if (success) {
      navigate(-1);
    } else {
      alert('Error on save character');
    }
  };

  return <CharacterComponent character={character} genders={genders} onSave={handleSave} />;
};
