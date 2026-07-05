# API (Proyecto Final Back-End/Node-JS)

API REST desarrollada en Node.js con Express para administrar el catálogo de productos de una tienda en línea. Permite consultar, crear, actualizar y eliminar productos almacenados en Firebase Firestore, además de autenticar usuarios mediante JWT.

## Stack
- Node.js
- Express.js
- Firebase Firestore
- JWT (jsonwebtoken)
- Jest + Supertest para pruebas
- dotenv para variables de entorno

## Cómo manipular la app
### Instalar dependencias
```bash
npm install
```

### Ejecutar en modo desarrollo
```bash
npm run dev
```

### Ejecutar la app normalmente
```bash
npm start
```

### Ejecutar pruebas
```bash
npm test
```

### Endpoints principales
- `GET /api/products` → lista de productos
- `GET /api/products/:id` → producto por id
- `POST /api/products` → crear producto (requiere token)
- `PUT /api/products/:id` → actualizar producto (requiere token)
- `DELETE /api/products/:id` → eliminar producto (requiere token)
- `POST /api/auth/login` → login de usuario

## Manejo de errores
La aplicación responde con estados HTTP para distintos casos:
- `404` para rutas no definidas o recursos no encontrados
- `401` cuando falta o es inválido el token de autenticación
- `403` cuando el token no es válido o expiró
- `400` para peticiones con datos inválidos o faltantes
- `500` para errores internos del servidor

## Tecnologías utilizadas
- Node.js
- Express
- Firebase
- JWT
- Jest
- Supertest
- dotenv

## Cómo se conectan los archivos
- `index.js` inicia la aplicación.
- `app.js` configura el servidor y enlaza las rutas.
- Cada router recibe las peticiones de una URL específica.
- El router delega al controller correspondiente.
- El controller valida datos y llama al model cuando hace falta.
- El model interactúa con Firebase para leer o escribir información.
- El middleware valida el token antes de permitir acciones protegidas.
- `token.generator.js` crea el token que devuelve el controlador de autenticación.


