# Documentación del Proyecto Inhibitory Control Backend

Este documento sirve como índice para toda la documentación disponible en el proyecto Inhibitory Control Backend. Aquí encontrarás enlaces a los diferentes documentos que describen la arquitectura, configuración y uso del sistema.

## Documentación de Arquitectura

La documentación de arquitectura proporciona información detallada sobre la estructura y diseño del sistema:

- [Diagramas C4](./architecture/c4-diagrams.md) - Contiene diagramas C4 para la aplicación Inhibitory Control Backend, ilustrando su arquitectura en diferentes niveles de abstracción (contexto, contenedor, componente y código).

- [Diagrama de Clases](./architecture/class-diagram.md) - Contiene un diagrama de clases detallado para la aplicación, ilustrando las relaciones entre las principales clases y modelos.

- [Diagrama de Paquetes](./architecture/package-diagram.md) - Ilustra la organización del código y las dependencias entre diferentes paquetes en la aplicación.

- [Manual de Ejecución](./architecture/execution-manual.md) - Proporciona instrucciones para configurar, instalar y ejecutar la aplicación Inhibitory Control Backend.

## Documentación General

- [README](../readme.md) - Proporciona una visión general del proyecto, sus características, estructura, endpoints de API e instrucciones de configuración.

## Estructura del Proyecto

La estructura general del proyecto se organiza de la siguiente manera:

```
inhibitory-control-backend/
├── server.js                  # Punto de entrada de la aplicación
├── package.json               # Metadatos del proyecto y dependencias
├── .env                       # Variables de entorno
├── src/                       # Código fuente
│   ├── routes/                # Definiciones de rutas API
│   ├── controllers/           # Manejadores de solicitudes
│   ├── services/              # Lógica de negocio
│   ├── repositories/          # Capa de acceso a datos
│   ├── models/                # Modelos de datos
│   ├── config/                # Configuración
│   └── clients/               # Clientes API externos
├── logs/                      # Archivos de registro
├── test/                      # Archivos de prueba
├── documentation/             # Documentación del proyecto
│   ├── architecture/          # Documentación de arquitectura
│   └── index.md               # Este archivo de índice
└── docker-compose.yml         # Configuración de Docker
```

## Cómo Usar Esta Documentación

1. Para entender la arquitectura general del sistema, comience con los [Diagramas C4](./architecture/c4-diagrams.md).
2. Para detalles sobre las clases y modelos, consulte el [Diagrama de Clases](./architecture/class-diagram.md).
3. Para comprender la organización del código, revise el [Diagrama de Paquetes](./architecture/package-diagram.md).
4. Para instrucciones sobre cómo ejecutar el sistema, siga el [Manual de Ejecución](./architecture/execution-manual.md).
5. Para una visión general rápida del proyecto, consulte el [README](../readme.md).