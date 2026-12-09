import { useOnlineStatus } from "../hooks/useOnlineStatus";

export function DetectarConexion() {
    const isOnline = useOnlineStatus()

    return (
        <div>
            <h2 className="font-bold">Estado de la conexión: </h2>
            {isOnline ? (
                <p className="text-green-600">Conectado a internet correctamente</p>
                ) : (
                <p className="text-red-600">Sin conexión a internet, intentelo de nuevo</p>
            )}  
        </div>
    )
}