// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Obtener elementos del DOM
    const pokemonInput = document.getElementById('pokemon-input');
    const searchBtn = document.getElementById('search-btn');
    const errorMessage = document.getElementById('error-message');
    const loading = document.getElementById('loading');
    const pokemonData = document.getElementById('pokemon-data');
    
    // Elementos donde se mostrarán los datos del Pokémon
    const pokemonName = document.getElementById('pokemon-name');
    const pokemonId = document.getElementById('pokemon-id');
    const pokemonImg = document.getElementById('pokemon-img');
    const pokemonTypes = document.getElementById('pokemon-types');
    const pokemonHeight = document.getElementById('pokemon-height');
    const pokemonWeight = document.getElementById('pokemon-weight');
    const pokemonAbilities = document.getElementById('pokemon-abilities');
    const pokemonStats = document.getElementById('pokemon-stats');
    
    // Agregar evento al botón de búsqueda
    searchBtn.addEventListener('click', searchPokemon);
    
    // Agregar evento al input para buscar al presionar Enter
    pokemonInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchPokemon();
        }
    });
    
    // Función para buscar Pokémon
    function searchPokemon() {
        const searchTerm = pokemonInput.value.trim().toLowerCase();
        
        if (searchTerm === '') {
            showError('Por favor, ingresa un nombre o número de Pokémon');
            return;
        }
        
        // Mostrar loading y ocultar otros elementos
        loading.classList.remove('hidden');
        pokemonData.classList.add('hidden');
        errorMessage.classList.add('hidden');
        
        // Realizar la petición a la API
        fetch(`https://pokeapi.co/api/v2/pokemon/${searchTerm}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Pokémon no encontrado');
                }
                return response.json();
            })
            .then(data => {
                displayPokemonData(data);
            })
            .catch(error => {
                showError(error.message);
            })
            .finally(() => {
                loading.classList.add('hidden');
            });
    }
    
    // Función para mostrar errores
    function showError(message) {
        errorMessage.querySelector('p').textContent = message;
        errorMessage.classList.remove('hidden');
        pokemonData.classList.add('hidden');
    }
    
    // Función para mostrar los datos del Pokémon
    function displayPokemonData(pokemon) {
        // Mostrar nombre e ID
        pokemonName.textContent = pokemon.name;
        pokemonId.textContent = `#${pokemon.id.toString().padStart(3, '0')}`;
        
        // Mostrar imagen
        pokemonImg.src = pokemon.sprites.other['official-artwork'].front_default || 
                         pokemon.sprites.front_default;
        pokemonImg.alt = `Imagen de ${pokemon.name}`;
        
        // Mostrar tipos
        pokemonTypes.innerHTML = '';
        pokemon.types.forEach(type => {
            const typeSpan = document.createElement('span');
            typeSpan.textContent = type.type.name;
            typeSpan.classList.add('type-badge', type.type.name);
            pokemonTypes.appendChild(typeSpan);
        });
        
        // Mostrar altura y peso (convertir de decímetros a metros y de hectogramos a kilogramos)
        pokemonHeight.textContent = `${(pokemon.height / 10).toFixed(1)} m`;
        pokemonWeight.textContent = `${(pokemon.weight / 10).toFixed(1)} kg`;
        
        // Mostrar habilidades
        pokemonAbilities.innerHTML = '';
        pokemon.abilities.forEach(ability => {
            const abilitySpan = document.createElement('span');
            abilitySpan.textContent = ability.ability.name;
            abilitySpan.classList.add('ability-badge');
            pokemonAbilities.appendChild(abilitySpan);
        });
        
        // Mostrar estadísticas
        pokemonStats.innerHTML = '';
        pokemon.stats.forEach(stat => {
            const statRow = document.createElement('div');
            statRow.classList.add('stat-row');
            
            const statName = document.createElement('div');
            statName.classList.add('stat-name');
            statName.textContent = stat.stat.name.replace('-', ' ');
            
            const statBarContainer = document.createElement('div');
            statBarContainer.classList.add('stat-bar-container');
            
            const statBar = document.createElement('div');
            statBar.classList.add('stat-bar');
            // La estadística máxima es 255, así que calculamos el porcentaje
            const percentage = (stat.base_stat / 255) * 100;
            statBar.style.width = `${percentage}%`;
            
            const statValue = document.createElement('div');
            statValue.classList.add('stat-value');
            statValue.textContent = stat.base_stat;
            
            statBarContainer.appendChild(statBar);
            statRow.appendChild(statName);
            statRow.appendChild(statBarContainer);
            statRow.appendChild(statValue);
            
            pokemonStats.appendChild(statRow);
        });
        
        // Mostrar los datos y ocultar mensajes de error
        pokemonData.classList.remove('hidden');
        errorMessage.classList.add('hidden');
    }
    
    // Buscar un Pokémon por defecto al cargar la página
    searchPokemon('pikachu');
    
    // Establecer un valor por defecto en el input
    pokemonInput.value = 'pikachu';
});