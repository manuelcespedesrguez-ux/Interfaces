/*import { useState } from "react"

interface Props {
    children: ReactNode
}

function Mensaje({children}: Props) {
    return <p>{children}</p>
}

export default function Ejem09() {
    return <Mensaje>
        Hola <strong>bro</strong>
    </Mensaje>
} */

// Crea un componente de react que convierta grados centígrados a Fahrenheit 
// Celsius a Fahrenheit: (°C × 9/5) + 32 = °F
// Mostrara 30º por defecto si no le pasa ningun valor
// Mostrará un mensaje de error si el valor introducido es < -273.15 para Celsius y < -459.67 para Fahrenheit

interface Props {
    celsius: number
}

function ConversorGrados({celsius}: Props) {
    const farenheit = (celsius * 9/5) + 32
    return <div style={{color: celsius < -273 ? "red" : "white"}}>{celsius}º C son {farenheit}º F</div>
}

export default function Ejem09() {
    return <>
        <ConversorGrados celsius={30} />
        <ConversorGrados celsius={-280} />
    </>
}