# proyecto-final-node

# Cómo se conectan todos los archivos
- index.js inicia la aplicación.
- app.js configura el servidor y enlaza las rutas.
- Cada router recibe los pedidos de una URL específica.
- El router pasa el pedido al controller correspondiente.
- El controller valida datos y llama al model cuando hace falta.
- El model habla con Firebase para leer o escribir productos.
- Cuando hay seguridad, el middleware comprueba el token antes de permitir la acción.
- token.generator.js crea el token que el auth.controller devuelve al usuario.





# API RESTfull

## Create Product

method: POST

endpoint: /api/products

body:

```json
{
  "title": "Producto 1",
  "price": 100
}
```

response:

```json
{
  "id": 1,
  "title": "Producto 1",
  "price": 100
}
```

status: 201

## Error Create Product

method: POST

endpoint: /api/products

body:

```json
{
  "title": "Producto 1"
}
```

response:

```json
{
  "error": "El campo price es requerido"
}
```

status: 422

## Testing

### Install dependencies

```shell
npm install -D jest supertest
```

### Run tests

```shell
npm test
```

### package.json

```json
{
  "scripts": {
    ...
    "test": "node --experimental-vm-modules node_modules/jest/bin/jest.js"
  },
  "devDependencies": {
    "jest": "^26.6.3",
    "supertest": "^6.1.3"
  }
}
```
