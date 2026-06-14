import React, { useEffect, useState } from 'react';

const PokeAPIExample = () => {
  const [pokemon, setPokemon] = useState([]);

  useEffect(() => {
    // Realiza la solicitud a la PokeAPI
    fetch('https://pokeapi.co/api/v2/pokemon?limit=700')
      .then(respuesta => respuesta.json())  // Convierte la respuesta en JSON
      .then(data => {
        console.log(data)
        // Ahora hacemos una solicitud adicional para cada Pokémon en la lista para obtener sus detalles
        const caracteristicas = data.results.map(poke =>
          fetch(poke.url).then(respuesta => respuesta.json())
        );
        
        // Esperamos a que todas las solicitudes se completen y almacenamos los datos en el estado
        Promise.all(caracteristicas).then(detalles => setPokemon(detalles));
      }) // Guarda los datos de los Pokémon en el estado
      .catch(error => console.error("Error en la fetching del Pokémon:", error)); // Muestra un error si la solicitud falla
  }, []);

  return (
    <div>
      <h1>Pokedex</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {pokemon.map((poke) => (
          <div key={poke.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px', width: '150px', textAlign: 'center' }}>
            <h2>{poke.name}</h2>
            <img src={poke.sprites.front_default} alt={poke.name} />
            <p>ID: {poke.id}</p>
            <p>Altura: {poke.height}</p>
            <p>Peso: {poke.weight}</p>
            <p>Experinecia base: {poke.base_experience}</p>
            <div>
                <h3>Tipos:</h3>
                <ul>
                    {poke.types.map((tipoInfo, indice) => (
                      <li key={indice}>
                        {tipoInfo.type.name}
                      </li>
                    ))}
                </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PokeAPIExample;
