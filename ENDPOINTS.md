# Endpoints y Ejemplos de Prueba

## Autenticación

### Registro
POST /api/auth/register
```json
{
  "username": "usuario1",
  "password": "123456",
  "rol": "organizador"
}
```

### Login
POST /api/auth/login
```json
{
  "username": "usuario1",
  "password": "123456"
}
```

## Conferencias

### Obtener todas
GET /api/conferencias
Headers: Authorization: Bearer {token}

### Crear
POST /api/conferencias
Headers: Authorization: Bearer {token}
```json
{
  "titulo": "Conferencia Node.js",
  "descripcion": "Todo sobre Node.js",
  "fecha": "2025-09-01T10:00:00.000Z",
  "lugar": "Auditorio Central"
}
```

### Actualizar
PUT /api/conferencias/{id}
Headers: Authorization: Bearer {token}
```json
{
  "titulo": "Conferencia Node.js Actualizada"
}
```

### Eliminar
DELETE /api/conferencias/{id}
Headers: Authorization: Bearer {token}

## Ponentes

### Obtener todos
GET /api/ponentes
Headers: Authorization: Bearer {token}

### Crear
POST /api/ponentes
Headers: Authorization: Bearer {token}
```json
{
  "nombre": "Juan Pérez",
  "especialidad": "JavaScript",
  "bio": "Experto en JS",
  "email": "juan@correo.com"
}
```

### Actualizar
PUT /api/ponentes/{id}
Headers: Authorization: Bearer {token}
```json
{
  "bio": "Bio actualizada"
}
```

### Eliminar
DELETE /api/ponentes/{id}
Headers: Authorization: Bearer {token}

## Asistencias

### Obtener todas
GET /api/asistencias
Headers: Authorization: Bearer {token}

### Registrar asistencia
POST /api/asistencias
Headers: Authorization: Bearer {token}
```json
{
  "conferenciaId": "id_conferencia"
}
```

### Actualizar asistencia
PUT /api/asistencias/{id}
Headers: Authorization: Bearer {token}
```json
{
  "fechaRegistro": "2025-09-01T10:00:00.000Z"
}
```

### Eliminar asistencia
DELETE /api/asistencias/{id}
Headers: Authorization: Bearer {token}
