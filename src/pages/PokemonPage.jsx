import { useParams } from 'react-router-dom'

import usePokemonDetail from '../hooks/usePokemonDetail'

import StatBar from '../components/StatBar'
import Header from '../components/Header'


function PokemonPage({ favorites, onToggle }) {
    const { name } = useParams()

    const { data: details, isLoading, error } = usePokemonDetail(name)

    if (isLoading) return <div>Загрузка ...</div>
    if (error) return <div>Что-то пошло не так</div>

    const isFavorite = favorites.some((p) => p.name === name)

    return (
        <>
            <Header/>
            <h1 className='pokemon-title'>{ name }</h1>
            <img
                src={details.sprites.other['official-artwork'].front_default ?? details.sprites.front_default}
                alt={`${name} official artwork`}
            /> 
            <div>Типы:
                {details.types.map((type) => (<div key={type.slot}>{type.type.name}</div>))}
            </div>
            <div>Характеристики:
                {details.stats.map((stat) => (<StatBar key={stat.stat.name} name={stat.stat.name} value={stat.base_stat}/>))}
            </div>
            <div>Антропометрические параметры:</div>
            <div>Рост: {details.height}</div>
            <div>Вес: {details.weight}</div>
            <button onClick={(e) => {
                e.preventDefault()
                onToggle({ name })
            }}>
                {isFavorite ? '★' : '☆'}
            </button>
        </>
    )
}

export default PokemonPage