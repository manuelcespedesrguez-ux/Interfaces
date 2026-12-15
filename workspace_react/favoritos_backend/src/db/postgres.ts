import pg from 'pg'

// protocolo://user:pass@servidor:puerto/nombre_bd
// https://postgress:Ad1234@localhost:5433/favoritos
export const pool = new pg.Pool(
    {
        connectionString: 'https://postgres:Ad1234@localhost:5433/favoritos',
        connectionTimeoutMillis: 5000
    }
)
pool.on('error', (error) => console.error('Fallo al conectarse a la base de datos', error.message))