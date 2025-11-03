# 📚 Documentación

Toda la documentación completa del proyecto está disponible en el siguiente repositorio:

[🔗 Ver documentación aquí](https://github.com/alejoDev117/Documentacion_Control_Inhibitorio)

# Node.js Clean Architecture API

A RESTful API built with Node.js, Express, and PostgreSQL following clean architecture principles.

## Features

- Clean architecture with separation of concerns (controllers, services, repositories, models)
- PostgreSQL database with Sequelize ORM
- RESTful API endpoints
- Swagger API documentation
- Unit tests with Jest
- Docker and Docker Compose setup
- Environment variable management

## Project Structure

```
├── src/
│   ├── config/         # Configuration files
│   ├── controllers/    # Request handlers
│   ├── middlewares/    # Express middlewares
│   ├── migrations/     # Database migrations
│   ├── models/         # Sequelize models
│   ├── repositories/   # Data access layer
│   ├── routes/         # API routes
│   ├── services/       # Business logic
│   ├── tests/          # Unit and integration tests
│   └── utils/          # Utility functions
├── .env                # Environment variables (not in git)
├── .env.example        # Example environment variables
├── Dockerfile          # Docker configuration
├── docker-compose.yml  # Docker Compose configuration
├── package.json        # Project dependencies
├── server.js           # Application entry point
└── README.md           # Project documentation
```

## API Endpoints

- `POST /api/items` - Create a new item
- `GET /api/items` - Get all items
- `GET /api/items/:id` - Get item by ID
- `GET /api-docs` - Swagger API documentation

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Docker and Docker Compose (for containerized setup)
- PostgreSQL (if running locally without Docker)

## Getting Started

### Using Docker

1. Clone the repository
2. Copy `.env.example` to `.env` and adjust values if needed
3. Run the application with Docker Compose:

```bash
docker-compose up
```

The API will be available at http://localhost:3000 and the Swagger documentation at http://localhost:3000/api-docs.

### Local Development

1. Clone the repository
2. Copy `.env.example` to `.env` and adjust values for your local PostgreSQL instance
3. Install dependencies:

```bash
npm install
```

4. Run database migrations:

```bash
npm run migrate
```

5. Start the development server:

```bash
npm run dev
```

## Running Tests

```bash
npm test
```

## Built With

- [Node.js](https://nodejs.org/) - JavaScript runtime
- [Express](https://expressjs.com/) - Web framework
- [Sequelize](https://sequelize.org/) - ORM for PostgreSQL
- [PostgreSQL](https://www.postgresql.org/) - Relational database
- [Swagger](https://swagger.io/) - API documentation
- [Jest](https://jestjs.io/) - Testing framework
- [Docker](https://www.docker.com/) - Containerization
