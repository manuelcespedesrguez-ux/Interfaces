import { useCounter } from "../hooks/useCounter"

export default function Ejem14() {

    const {cont, incrementar, reset} = useCounter()

    return <div>
        <button className="border rounded-2xl bg-amber-400 p-3 text-2xl text-black" onClick={incrementar} onDoubleClick={reset}>{cont}</button>
        
    </div>
}