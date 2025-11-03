# API Client

Esta capa proporciona una interfaz para consumir APIs REST externas en la aplicación Node.js.

## Instalación

Asegúrate de tener axios instalado:

```bash
npm install axios --save
```

## Uso Básico

```javascript
const { ApiClient } = require('../clients');

// Crear una instancia del cliente con una URL base
const apiClient = new ApiClient('https://api.ejemplo.com');

// Realizar una solicitud GET
async function obtenerDatos() {
  try {
    const datos = await apiClient.get('/usuarios', { limite: 10 });
    console.log(datos);
  } catch (error) {
    console.error('Error al obtener datos:', error.message);
  }
}
```

## Métodos Disponibles

### Constructor

```javascript
const apiClient = new ApiClient(baseURL, defaultHeaders);
```

- `baseURL` (string): URL base para todas las solicitudes
- `defaultHeaders` (object): Encabezados predeterminados para todas las solicitudes

### GET

```javascript
const respuesta = await apiClient.get(endpoint, params, headers);
```

- `endpoint` (string): Ruta del endpoint
- `params` (object): Parámetros de consulta (opcional)
- `headers` (object): Encabezados personalizados (opcional)

### POST

```javascript
const respuesta = await apiClient.post(endpoint, data, params, headers);
```

- `endpoint` (string): Ruta del endpoint
- `data` (object): Datos para enviar en el cuerpo de la solicitud
- `params` (object): Parámetros de consulta (opcional)
- `headers` (object): Encabezados personalizados (opcional)

### PUT

```javascript
const respuesta = await apiClient.put(endpoint, data, params, headers);
```

- `endpoint` (string): Ruta del endpoint
- `data` (object): Datos para enviar en el cuerpo de la solicitud
- `params` (object): Parámetros de consulta (opcional)
- `headers` (object): Encabezados personalizados (opcional)

### DELETE

```javascript
const respuesta = await apiClient.delete(endpoint, params, headers);
```

- `endpoint` (string): Ruta del endpoint
- `params` (object): Parámetros de consulta (opcional)
- `headers` (object): Encabezados personalizados (opcional)

## Manejo de Errores

El cliente maneja automáticamente los errores y proporciona mensajes descriptivos:

- Errores de respuesta del servidor (códigos de estado fuera del rango 2xx)
- Errores de red (sin respuesta del servidor)
- Errores de configuración de la solicitud

## Ejemplo de Cliente Especializado

Puedes crear clientes especializados para APIs específicas:

```javascript
const { ApiClient } = require('../clients');

class ServicioUsuariosClient {
  constructor(baseURL, token) {
    this.apiClient = new ApiClient(baseURL, {
      'Authorization': `Bearer ${token}`
    });
  }

  async obtenerUsuarios(params = {}) {
    return this.apiClient.get('/usuarios', params);
  }

  async obtenerUsuarioPorId(id) {
    return this.apiClient.get(`/usuarios/${id}`);
  }

  async crearUsuario(datosUsuario) {
    return this.apiClient.post('/usuarios', datosUsuario);
  }

  async actualizarUsuario(id, datosUsuario) {
    return this.apiClient.put(`/usuarios/${id}`, datosUsuario);
  }

  async eliminarUsuario(id) {
    return this.apiClient.delete(`/usuarios/${id}`);
  }
}
```

## Características

- Soporte para URL base configurable
- Encabezados personalizados por solicitud
- Parámetros de consulta
- Manejo de errores robusto
- Interfaz simple y consistente