import { useMemo } from 'react'

import { useSearchParams } from 'react-router-dom'

import Header from '../components/Header'
import PokemonCard from '../components/PokemonCard'

import usePokemonList from '../hooks/usePokemonList'

function MainPage({ favorites, onToggle }) {
    const {
      data,
      isLoading, 
      error,
      fetchNextPage,
      hasNextPage,
      isFetchingNextPage
    } = usePokemonList()

    const [searchParams] = useSearchParams()
    const query = searchParams.get('search') ?? ''

    const pokemons = useMemo(() =>
      data?.pages.flatMap(page => page.results) ?? []
    , [data])

    const filteredPokemons = useMemo(() => {
      return pokemons.filter(pokemon =>
        pokemon.name.toLowerCase().includes(query.toLowerCase())
      )
    }, [pokemons, query])

    if (isLoading) return <div>Загрузка ...</div>
    if (error) return <div>Что-то пошло не так</div>

    return (
        <>
          <Header/>
          <div className="pokemon-grid">
            {filteredPokemons.map((pokemon) => (
              <PokemonCard key={pokemon.name} pokemon={pokemon} favorites={favorites} onToggle={onToggle}/>
            ))}
          </div>
          {hasNextPage && (
            <button onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
              {isFetchingNextPage ? 'Загрузка...' : 'Загрузить еще'}
            </button>
          )}
        </>
    )
}

export default MainPage