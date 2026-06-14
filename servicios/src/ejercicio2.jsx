import React, { useState } from 'react';
import './App.css'
const PokeInfo = () => {
  const [pokemonName, setPokemonName] = useState('');
  const [pokemonData, setPokemonData] = useState(null);
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchPokemonData = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`);
      if (!response.ok) {
        throw new Error('No se encontró el Pokémon');
      }
      const data = await response.json();
      setPokemonData(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchPokemonList = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=200'); // Limite de 20 Pokémon
      if (!response.ok) {
        throw new Error('No se pudieron cargar los Pokémon');
      }
      const data = await response.json();
      setPokemonList(data.results); // Solo los nombres y URL de los Pokémon
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (event) => {
    setPokemonName(event.target.value);
  };

  const handleSearchClick = () => {
    fetchPokemonData();
  };

  const handleShowAllClick = () => {
    fetchPokemonList();
  };

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>Información de Pokémon</h1>

      {/* Input para buscar Pokémon por nombre */}
      <input 
        type="text" 
        value={pokemonName} 
        onChange={handleInputChange} 
        placeholder="Ingresa el nombre del Pokémon" 
        style={{ padding: '10px', fontSize: '16px' }} 
      />
      <button onClick={handleSearchClick} style={{ padding: '10px', fontSize: '16px', marginLeft: '10px' }}>
        Buscar
      </button>

      {/* Botón para cargar una lista de Pokémon */}
      <button onClick={handleShowAllClick} style={{ padding: '10px', fontSize: '16px', marginLeft: '10px' }}>
        Mostrar Todos los Pokémon
      </button>

      {loading && <p>Cargando...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* Mostrar la información de un solo Pokémon */}
      {pokemonData && (
        <div style={{ marginTop: '20px' }}>
          <h2>{pokemonData.name.charAt(0).toUpperCase() + pokemonData.name.slice(1)}</h2>
          <img src={pokemonData.sprites.front_default} alt={pokemonData.name} style={{ width: '150px' }} />
          <p><strong>Tipo:</strong> {pokemonData.types.map(type => type.type.name).join(', ')}</p>
          <p><strong>Estadísticas:</strong></p>
          <ul>
            {pokemonData.stats.map(stat => (
              <li key={stat.stat.name}>
                {stat.stat.name}: {stat.base_stat}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Mostrar la lista de Pokémon */}
      {pokemonList.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h2>Lista de Pokémon</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
            {pokemonList.map((pokemon, index) => (
              <div key={index} style={{ margin: '10px', textAlign: 'center' }}>
                <p>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</p>
                <img
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`}
                  alt={pokemon.name}
                  style={{ width: '80px' }}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PokeInfo;

