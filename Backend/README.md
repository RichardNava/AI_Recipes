# Recipe Book API Backend

Este es el backend de la API para un libro de recetas, construido con Node.js y Express.

## Estructura del Proyecto

- `models/`: Contiene los modelos de datos (e.g., Recipe.js)
- `routes/`: Define las rutas de la API (e.g., recipeRoutes.js)
- `controllers/`: Contiene la lógica de negocio para manejar las solicitudes (e.g., recipeController.js)
- `server.js`: Punto de entrada del servidor

## Instalación

1. Navega al directorio Backend:
   ```
   cd API_IA/Backend
   ```

2. Instala las dependencias:
   ```
   npm install
   ```

## Uso

Para iniciar el servidor:
```
npm start
```

El servidor se ejecutará en `http://localhost:3000`.

## Endpoints

### GET /api/recipes
Devuelve una lista de todas las recetas.

### POST /api/recipes
Crea una nueva receta. Requiere un body JSON con:
- `title`: string (requerido)
- `ingredients`: array de strings (requerido)
- `instructions`: string (requerido)

Ejemplo de body:
```json
{
  "title": "Pasta Carbonara",
  "ingredients": ["Pasta", "Huevos", "Queso", "Panceta"],
  "instructions": "Cocina la pasta, mezcla con los huevos y queso, añade panceta..."
}
```

## Arquitectura

Este proyecto forma parte de una pila MERN:
- MongoDB (pendiente de implementar)
- Express (backend actual)
- React (frontend en `../frontend`)
- Node.js

## Próximos Pasos

- Implementar base de datos con MongoDB
- Mejorar frontend con React
- Añadir autenticación
- Más endpoints (actualizar, eliminar recetas)