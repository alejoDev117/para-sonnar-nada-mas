# Execution Manual for Inhibitory Control Backend

This document provides instructions for setting up, configuring, and running the Inhibitory Control Backend application.

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v14 or higher)
- npm (v6 or higher)
- PostgreSQL (v12 or higher)
- Git

## Installation

### Clone the Repository

```bash
git clone <repository-url>
cd ControlInhibitorioBackEnd
```

### Install Dependencies

Using npm:

```bash
npm install
```

Alternatively, you can use the provided batch file on Windows:

```bash
install-dependencies.bat
```

## Configuration

### Environment Variables

Create a `.env` file in the root directory with the following variables:

```
# Server Configuration
PORT=3005
NODE_ENV=development

# Database Configuration
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=your_db_name
DB_HOST=localhost
DB_PORT=5432
DB_SCHEMA=public
```

Replace the placeholder values with your actual database credentials.

### Database Setup

1. Create a PostgreSQL database with the name specified in your `.env` file.
2. Run the database migrations:

```bash
npm run migrate
```

3. (Optional) Seed the database with initial data:

```bash
npm run seed
```

## Running the Application

### Development Mode

To run the application in development mode with automatic reloading:

```bash
npm run dev
```

### Production Mode

To run the application in production mode:

```bash
npm start
```

## Docker Deployment

The application can also be run using Docker:

1. Make sure Docker and Docker Compose are installed on your system.
2. Build and start the containers:

```bash
docker-compose up -d
```

3. To stop the containers:

```bash
docker-compose down
```

## API Documentation

Once the application is running, you can access the Swagger API documentation at:

```
http://localhost:3005/api-docs
```

This provides a detailed overview of all available endpoints and their usage.

## Testing

To run the test suite:

```bash
npm test
```

## Logging

Logs are stored in the `logs` directory:

- `logs/combined.log`: Contains all logs
- `logs/error.log`: Contains only error logs

## Troubleshooting

### Database Connection Issues

If you encounter database connection issues:

1. Verify that PostgreSQL is running
2. Check that the database credentials in your `.env` file are correct
3. Ensure the database specified in `DB_NAME` exists
4. Check the logs for specific error messages

### Server Won't Start

If the server fails to start:

1. Check if another process is already using the specified port
2. Verify that all dependencies were installed correctly
3. Check the logs for specific error messages

## Support

For additional support or questions, please contact the development team.