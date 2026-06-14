// App.jsx
import React, { useEffect, useState } from 'react';
import Table from './Table.jsx'
function App() {
  const usuarios = [
    { id: 1, nombre: "Jairo", edad: 22 },
    { id: 2, nombre: "Ana", edad: 25 },
    { id: 3, nombre: "Luis", edad: 30 },
  ];
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPokemon() {
      try {
        // Primera solicitud para obtener la lista de Pokémon
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=101');
        const data = await response.json();

        // Hacemos una solicitud individual para cada Pokémon en la lista
        const pokemonDetails = await Promise.all(
          data.results.map(async (pokemon) => {
            const pokeResponse = await fetch(pokemon.url);
            const pokeData = await pokeResponse.json();
            return pokeData;
          })
        );

        setPokemon(pokemonDetails);
        setLoading(false);
      } catch (error) {
        console.error("Error al cargar los datos de la PokeAPI", error);
      }
    }

    fetchPokemon();
  }, []);

  if (loading) return <div>Cargando...</div>;

  return (
    <div>
      <Table data={usuarios} />
      <h1>Pokedex</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {pokemon.map((poke) => (
          <div key={poke.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
            <h2>{poke.name}</h2>
            <img src={poke.sprites.front_default} alt={poke.name} />
            <p>Altura: {poke.height}</p>
            <p>Peso: {poke.weight}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
