import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

import useDebounce from '../utils/useDebounce'

import useTheme from '../hooks/useTheme'

import './Header.css'

function Header() {
    const [searchParams, setSearchParams] = useSearchParams()
    const [inputValue, setInputValue] = useState(searchParams.get('search') ?? '')
    const debouncedValue = useDebounce(inputValue)
    const { theme, toggleTheme } = useTheme()

    useEffect(() => {
        setSearchParams(debouncedValue ? { search: debouncedValue } : {}, { replace: true })
    }, [debouncedValue])

    return (
        <div className='header'>
            <h1><Link to='/' className='header-link'>Pokédex</Link></h1>
            <input
                type='text'
                plaсeholder='Поиск покемона...'
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
            />
            <nav className='header-nav'>
                <Link to='/favorites' className='header-link'>Избранное</Link>
                <button onClick={toggleTheme}>
                    {theme === 'light' ? '🌙' : '☀️'}
                </button>
            </nav>

        </div>
    )
}

export default Header