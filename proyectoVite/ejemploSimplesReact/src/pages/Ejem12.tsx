import { useEffect, useState } from "react"
import {PokemonService } from "../services/PokemonService"
import { type Pokemon } from "../models/Pokemon"

export default function Ejem12() {
    
    const [pokemons, setPokemons] = useState<Pokemon[]>([])
    const  [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState<boolean>(true)

    useEffect(  () => { // Se ejecuta cuando se monta el componente
        const controller = new AbortController()
        let active = true
        async function load() {
            try{
                const datos = await PokemonService(controller.signal)
                setPokemons(datos)
            } catch(error) {
                if(active) setError("¡¡¡Error chungo!!! " + error)
            } finally {
                if(active) setLoading(false)
            }        
        }
        load()

        return () => { // Se ejecuta cuando se desmonta el componente
            active = false
            controller.abort() 
        }
    }, [])

    if(loading) return <div className="font-mono tracking-wider">Cargando pokemon...</div>
    if(error) return <div className="font-mono tracking-wider text-red-500 text-4xl">{error}</div>
    if(pokemons.length === 0) return <div className="font-mono tracking-wider text-yellow-500 text-4xl">No hay pokemon disponibles</div>

    return (
        <>
            <div className="p-4 font-mono uppercase tracking-wider">
                <h1 className="p-4 font-bold text-4xl text-blue-500 text-shadow-md text-shadow-amber-300">Pokemon</h1>
                <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-8 px-4 text-blue-500 text-2xl">
                    {pokemons.map( pokemon => <li key={pokemon.name}>{pokemon.name}</li>)}
                </ul>
            </div>
        </>
    )
    
}