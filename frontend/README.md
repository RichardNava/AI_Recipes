# Recipe Book Frontend (React)

Interfaz creada con Create React App y consumiendo el backend en `http://localhost:3000`.

## Arquitectura MERN

- MongoDB (futuro)
- Express (API en `../Backend`)
- React (frontend actual)
- Node.js

## Ejecutar

1. `cd API_IA/Backend` y `npm install`, luego `npm start`.
2. `cd API_IA/frontend` y `npm install`, luego `npm start`.

El frontend usará proxy en `package.json` a `http://localhost:3000`.

## Flujo

1. Carga datos de `GET /api/recipes`.
2. Agrega recetas en formulario y guarda en `localStorage`.
3. Calendario mensual con desayuno/comida/cena.

## Notas

- Si el backend no responde usa cache local.
- Cambiar puerto de frontend si 3000 está ocupado:
  - Windows (PowerShell): `$env:PORT=3001; npm start`
