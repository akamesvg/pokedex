import { useInfiniteQuery } from '@tanstack/react-query'

import { BASE_URL, LIMIT } from '../constants/api'


function usePokemonList() {
    return useInfiniteQuery({
        queryKey: ['pokemon'],
        queryFn: async ({ pageParam }) => {
            const response = await fetch(`${BASE_URL}/pokemon?limit=${LIMIT}&offset=${pageParam}`)
            const result = await response.json()
            return result
        },
        initialPageParam: 0,
        getNextPageParam: (lastPage, allPages) => {
            return lastPage.next ? allPages.length * LIMIT : undefined
        }
    })
}

export default usePokemonList