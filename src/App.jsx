import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'

import MainPage from './pages/MainPage'
import PokemonPage from './pages/PokemonPage'
import FavoritesPage from './pages/FavoritesPage'

import './App.css'

function App() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites')
    return saved ? JSON.parse(saved) : []
  })

  const toggleFavorite = (pokemon) => {
    setFavorites((prev) => {
      const exists = prev.some((p) => p.name === pokemon.name)
      return exists
          ? prev.filter((p) => p.name !== pokemon.name)
          : [...prev, pokemon]
    })
  }

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  return (
    <Routes>
      <Route path="/" element={<MainPage favorites={favorites} onToggle={toggleFavorite}/>}/>
      <Route path="/pokemon/:name" element={<PokemonPage favorites={favorites} onToggle={toggleFavorite}/>}/>
      <Route path="/favorites" element={<FavoritesPage favorites={favorites} onToggle={toggleFavorite}/>}/>
    </Routes>
  )
}

export default App
