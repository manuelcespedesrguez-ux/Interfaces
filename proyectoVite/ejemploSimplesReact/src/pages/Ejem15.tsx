import { useParams } from "react-router"

export default function Ejem15() {
    const {id} = useParams()
    if(!id)
        return <div>No se ha indicado ningún parámetro</div>

    return <div>
        Soy el ejemplo 15 y me estás pasando como parámetro{id}
    </div>
}