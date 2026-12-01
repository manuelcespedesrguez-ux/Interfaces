const nombres = ["Antonio", "Marta", "Cristina", "Ángel", "Pepe", "Daniel"]
const asignaturas = [
    {id:2, nombre: "Gestión Empresarial", profesor: "Ángel", dificultad: 8},
    {id:4, nombre: "Interfaces", profesor: "Ángel", dificultad: 5},
    {id:5, nombre: "Programación de Servicios y Procesos", profesor: "Pepe", dificultad: 6},
    {id:7, nombre: "Acceso a Datos", profesor: "Antonio", dificultad: 7},
    {id:8, nombre: "Programación Multimedia", profesor: "Pepe", dificultad:9},
    {id:9, nombre: "Inglés", profesor: "Marta / Cristina", dificultad: 0},
    {id:10, nombre: "IPE II", profesor: "Daniel", dificultad: 0},
    {id:12, nombre: "Digitalización", profesor: "Antonio", dificultad: 6}  
]

function Profesores() {
    return (
        <div className="p-4 text-white font-bold flex gap-4 justify-center">
            <div className="text-left">
                <h1 className="p-2">Lista de Profesores</h1>
                <ul className="p-4">
                {nombres.map((nombre, index) => <li key={index}>{nombre}</li>)}
                </ul>
            </div>
            <div className="text-right">
                <h2 className="p-2">Lista de Asignaturas</h2>
                <ul className="p-4">
                    {asignaturas.map((asig) => 
                        <li className={asig.dificultad < 5 ? "text-red-500" : "text-green-500"} key={asig.id}>{asig.nombre} - {asig.profesor} - {asig.dificultad}</li>)}
                </ul>
            </div>
        </div>
    )
}

export default function Ejem10() {
    return <Profesores/>
}