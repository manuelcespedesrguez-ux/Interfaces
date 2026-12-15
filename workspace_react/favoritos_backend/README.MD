## Iniciar node
npm init -y

## Instalar la dependencia de express
npm i express

## Instalar la dependencia de typescript
npm i -D typescript @types/express @types/node

## Añadimos los scripts de ejecución
```
    "dev": "tsx watch src/server.js",
    "build": "tsc",
    "start": "node dist/server.ts"
```
## Arrancar el contenedor de bd
docker compose up -d
docker compose ps
docker compose exec db psql -U postgres -d favoritos

## Instalar la dependencia de postgresql
```
npm i pg 
npm i -D --save-dev @types/pg
```

## Instalamos la dependencia Argon2
```
npm i argon2
```

## Instalamos la dependencia de validador de contraseña Zod
```
npm i zod
```