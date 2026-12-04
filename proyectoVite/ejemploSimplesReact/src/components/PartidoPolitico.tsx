export interface Propuesta {
    tema: string
    texto: string
}

export interface Fuente {
    titulo: string
    url: string
}

export interface PartidoPoliticoProps {
    nombre: string
    siglas: string
    descripcion: string
    web: string
    logo: string
    representante: string
    cargoRepresentante: string
    foto: string
    color: string
    propuestas: Propuesta[]
    fuentes: Fuente[]
    fechaConsulta: string
    creditosImagenes: string
}

export function PartidoPolitico({
    nombre,
    siglas,
    descripcion,
    web,
    logo,
    representante,
    cargoRepresentante,
    foto,
    color,
    propuestas,
    fuentes,
    fechaConsulta,
    creditosImagenes,
}: PartidoPoliticoProps) {
    return (
        <article className="max-w-3xl mx-auto p-6">
            <header className="flex items-center justify-center gap-4 mb-2">
                <h1 className="text-3xl md:text-5xl font-bold text-center" style={{ color }}>
                    {nombre} ({siglas})
                </h1>
                <img
                    src={logo}
                    alt={`Logo ${siglas}`}
                    className="w-16 h-16 shrink-0 object-contain bg-white rounded-xl p-2 shadow-md"
                />
            </header>
            <p className="text-center mb-8">{descripcion}</p>

            <section className="mb-6">
                <h2 className="text-xl font-semibold mb-2" style={{ color }}>Datos</h2>
                <ul>
                    <li>Siglas: {siglas}</li>
                    <li>{cargoRepresentante}: {representante}</li>
                    <li>
                        Web oficial:{' '}
                        {web
                            ? <a href={web} target="_blank" rel="noreferrer" className="underline">{web}</a>
                            : 'por completar'}
                    </li>
                </ul>
            </section>

            <section className="mb-6">
                <h2 className="text-xl font-semibold mb-1" style={{ color }}>
                    Propuestas y posiciones
                </h2>
                <ul>
                    {propuestas.map(p => (
                        <li key={p.tema} className="mb-3">
                            <strong style={{ color }}>{p.tema}:</strong> {p.texto}
                        </li>
                    ))}
                </ul>
            </section>

            <figure className="flex flex-col items-center gap-2 mb-6">
                <img
                    src={foto}
                    alt={representante}
                    className="h-80 w-64 object-cover object-top rounded-xl shadow-lg"
                />
                <figcaption className="text-sm">{cargoRepresentante}: {representante}</figcaption>
            </figure>

            <footer className="text-sm border-t pt-4">
                <h2 className="font-semibold">Fuentes (consultadas el {fechaConsulta})</h2>
                <ul>
                    {fuentes.map(f => (
                        <li key={f.url}>
                            <a href={f.url} target="_blank" rel="noreferrer" className="underline">{f.titulo}</a>
                        </li>
                    ))}
                </ul>
                <p className="mt-2"><strong>Imágenes:</strong> {creditosImagenes}</p>
            </footer>
        </article>
    )
}
