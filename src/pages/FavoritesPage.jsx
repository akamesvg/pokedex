import Header from '../components/Header'
import PokemonCard from '../components/PokemonCard'

function FavoritesPage({ favorites, onToggle }) {
    return (
        <>
            <Header/>
            <div className='pokemon-grid'>
                {favorites.map((pokemon) => (
                    <PokemonCard key={pokemon.name} pokemon={pokemon} favorites={favorites} onToggle={onToggle}/>
                ))}
            </div>
        </>
    )
}

export default FavoritesPage