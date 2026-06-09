import { useQuery } from '@tanstack/react-query'

import { BASE_URL } from '../constants/api'


function usePokemonDetail(name) {
    return useQuery({
        queryKey: ['pokemon', name],
        queryFn: async () => {
            const response = await fetch(`${BASE_URL}/pokemon/${name}`)
            const result = await response.json()
            return result
        }
    })
}

export default usePokemonDetail