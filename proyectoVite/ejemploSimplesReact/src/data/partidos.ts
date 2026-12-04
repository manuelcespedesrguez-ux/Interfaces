import type { PartidoPoliticoProps } from '../components/PartidoPolitico'
import PP from '../assets/PP.png'
import Alberto from '../assets/Alberto.jpg'
import PSOE from '../assets/PSOE.png'
import Pedro from '../assets/Pedro.jpg'
import Vox from '../assets/Vox.webp'
import Abascal from '../assets/Abascal.jpg'
import FrenteAmplio from '../assets/Logo_Frente_Amplio.webp'
import Ada from '../assets/Ada.webp'

const FECHA_CONSULTA = '28/11/2026'

const CREDITOS = 'Imágenes obtenidas de la web oficial de cada partido.'

export interface Partido extends PartidoPoliticoProps {
    ruta: string
    nombreCorto: string
}

export const partidos: Partido[] = [
    {
        ruta: '/partidopopular',
        nombreCorto: 'PP',
        nombre: 'Partido Popular',
        siglas: 'PP',
        descripcion: 'Partido de centro-derecha de ámbito estatal.',
        web: 'https://www.pp.es',
        logo: PP,
        representante: 'Alberto Núñez Feijóo',
        cargoRepresentante: 'Presidente del partido',
        foto: Alberto,
        color: '#0284c7',
        propuestas: [
            { tema: 'Economía y empleo', texto: 'Propone una bajada generalizada de impuestos para impulsar la economía.' },
            { tema: 'Vivienda', texto: 'Plantea construir un millón de viviendas y ejecutar un plan de infraestructuras de más de 300.000 millones de euros a 15 años.' },
            { tema: 'Otras propuestas destacadas', texto: 'Incorporar al menos 4.500 médicos a Atención Primaria, implantar una prueba de acceso a la Universidad (EBAU) común para toda España y endurecer la política migratoria.' },
        ],
        fuentes: [{ titulo: 'Web oficial del Partido Popular', url: 'https://www.pp.es' }],
        fechaConsulta: FECHA_CONSULTA,
        creditosImagenes: CREDITOS,
    },
    {
        ruta: '/partidosocialista',
        nombreCorto: 'PSOE',
        nombre: 'Partido Socialista Obrero Español',
        siglas: 'PSOE',
        descripcion: 'Partido socialdemócrata de ámbito estatal.',
        web: 'https://www.psoe.es',
        logo: PSOE,
        representante: 'Pedro Sánchez Pérez-Castejón',
        cargoRepresentante: 'Secretario general',
        foto: Pedro,
        color: '#dc2626',
        propuestas: [
            { tema: 'Economía y empleo', texto: 'Propone reducir la jornada laboral a 37,5 horas semanales sin bajada de sueldo (con el objetivo de avanzar hacia las 35 horas) y mantener el SMI por encima del 60 % del salario medio.' },
            { tema: 'Vivienda', texto: 'Plantea destinar el 1 % del PIB anual a políticas de vivienda y crear un parque público de 100.000 viviendas asequibles.' },
            { tema: 'Otras propuestas destacadas', texto: 'Blindar las pensiones con el IPC y el derecho al aborto en la Constitución, universalizar la educación pública de 0 a 3 años y reforzar la sanidad pública (con atención psicológica gratuita en un máximo de 30 días).' },
        ],
        fuentes: [{ titulo: 'Web oficial del PSOE', url: 'https://www.psoe.es' }],
        fechaConsulta: FECHA_CONSULTA,
        creditosImagenes: CREDITOS,
    },
    {
        ruta: '/vox',
        nombreCorto: 'Vox',
        nombre: 'Vox',
        siglas: 'Vox',
        descripcion: 'Partido de derecha nacionalista de ámbito estatal.',
        web: 'https://www.voxespana.es',
        logo: Vox,
        representante: 'Santiago Abascal Conde',
        cargoRepresentante: 'Presidente del partido',
        foto: Abascal,
        color: '#16a34a',
        propuestas: [
            { tema: 'Economía y empleo', texto: 'Defiende una rebaja masiva de impuestos, la desregulación económica y reducir el tamaño de la Administración eliminando subvenciones a partidos, sindicatos y ONG.' },
            { tema: 'Vivienda', texto: 'Propone derogar la Ley de Vivienda y liberalizar el suelo para construir más.' },
            { tema: 'Otras propuestas destacadas', texto: 'Deportación de inmigrantes en situación irregular, refuerzo de las fronteras de Ceuta y Melilla, "prioridad nacional" para los españoles en el acceso a ayudas sociales y recuperar el plan de energía nuclear alargando la vida de las centrales.' },
        ],
        fuentes: [{ titulo: 'Web oficial de Vox', url: 'https://www.voxespana.es' }],
        fechaConsulta: FECHA_CONSULTA,
        creditosImagenes: CREDITOS,
    },
    {
        ruta: '/frenteamplio',
        nombreCorto: 'FA',
        nombre: 'Frente Amplio',
        siglas: 'FA',
        descripcion: 'Candidatura que concurre a las elecciones generales del 29-N con Ada Colau como candidata.',
        web: 'https://frenteamplio.info/', 
        logo: FrenteAmplio,
        representante: 'Ada Colau Ballano',
        cargoRepresentante: 'Candidata a la Presidencia del Gobierno',
        foto: Ada,
        color: '#fb923c',
        propuestas: [
            { tema: 'Economía y empleo', texto: 'Defiende una reforma fiscal progresiva (tasa del 3 % a patrimonios superiores a 50 millones de euros, tipo mínimo del 20 % en Sociedades para grandes corporaciones y rebaja del IRPF para rentas inferiores a 27.000 euros) y avanzar hacia una jornada de 32 horas semanales.' },
            { tema: 'Vivienda', texto: 'Es su eje central: propone 1,5 millones de viviendas públicas en alquiler asequible en 12 años, limitar los precios del alquiler en zonas tensionadas, prohibir los desahucios sin alternativa habitacional y expropiar inmuebles a grandes propietarios corporativos.' },
            { tema: 'Otras propuestas destacadas', texto: 'Un referéndum para resolver la cuestión territorial y reconocer la plurinacionalidad, según recogen los medios consultados.' },
        ],
        fuentes: [
            { titulo: 'Democrata.es: programa electoral de Frente Amplio', url: 'https://www.democrata.es/elecciones-generales-espana/frente-amplio-programa-electoral-reforma-fiscal-servicios-publicos-vivienda/' },
            { titulo: 'Democrata.es: Frente Amplio apuesta por un referéndum territorial', url: 'https://www.democrata.es/en/politics/broad-front-is-betting-on-a-referendum-to-resolve-the-territorial-issue-and-recognize-plurinationality/' },
            { titulo: 'Artículo 14: programa de Frente Amplio para el 29-N', url: 'https://www.articulo14.es/politica/programa-electoral-de-frente-amplio-para-las-elecciones-del-29n-propuestas-sobre-vivienda-inmigracion-sanidad-y-pensiones-20261117.html' },
        ],
        fechaConsulta: FECHA_CONSULTA,
        creditosImagenes: CREDITOS,
    },
]
