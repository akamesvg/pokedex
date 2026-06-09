import { Link } from 'react-router-dom' 

import usePokemonDetail from '../hooks/usePokemonDetail'
import './PokemonCard.css'

function PokemonCard({ pokemon, favorites, onToggle }) {
  const { data: details, isLoading, error } = usePokemonDetail(pokemon.name)

  if (isLoading) return <div>Загрузка ...</div>
  if (error) return <div>Что-то пошло не так</div>

  const isFavorite = favorites.some((p) => p.name === pokemon.name)

    return (
        <Link to={`/pokemon/${pokemon.name}`} className='card'>
            <div className="pokemon-name">{pokemon.name}</div>
            <img className="art" src={details?.sprites.other['official-artwork'].front_default} alt={`${pokemon.name} official artwork`}></img>
            <button onClick={(e) => {
                e.preventDefault()
                onToggle(pokemon)
            }}>
                {isFavorite ? '★' : '☆'}
            </button>
        </Link>
    )
}

export default PokemonCard