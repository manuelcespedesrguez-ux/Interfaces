import { useEffect, useState } from "react"

interface Pokemon {
    name: string
}

async function loadPokemons(): Promise<Pokemon[]> {
    const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=10')
    const pokemons = await response.json()
    return pokemons.results
}

export default function Ejem12() {
    
    const [pokemons, setPokemons] = useState<Pokemon[]>([])

    useEffect(  () => { // Se ejecuta cuando se monta el componente
            async function load() {
            const datos = await loadPokemons()
            setPokemons(datos)
        }
        load()
    }, [])

    return (
        <ul>
            {pokemons.map( pokemon => <li key={pokemon.name}>{pokemon.name}</li>)}
        </ul>
    )
    
}