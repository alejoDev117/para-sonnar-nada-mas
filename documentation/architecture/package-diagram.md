# Package Diagram for Inhibitory Control Backend

This document contains a package diagram for the Inhibitory Control Backend application, illustrating the organization of the codebase and the dependencies between different packages.

## Package Structure Diagram

```mermaid
graph TD
    subgraph "Inhibitory Control Backend"
        A[server.js] --> B[src]
        B --> C[routes]
        B --> D[controllers]
        B --> E[services]
        B --> F[repositories]
        B --> G[models]
        B --> H[config]
        B --> I[clients]
        
        C --> D
        D --> E
        E --> F
        F --> G
        E --> I
        G --> H
        I --> H
    end
    
    classDef root fill:#f9f,stroke:#333,stroke-width:2px
    classDef package fill:#bbf,stroke:#333,stroke-width:1px
    
    class A root
    class B,C,D,E,F,G,H,I package
```

## Package Dependencies

```mermaid
flowchart TD
    subgraph "Entry Point"
        A[server.js]
    end
    
    subgraph "Configuration"
        H1[config/sequelize.js]
        H2[config/database.js]
        H3[config/logger.js]
    end
    
    subgraph "API Routes"
        C1[routes/index.js]
        C2[routes/levelRoutes.js]
        C3[routes/trainingSessionRoutes.js]
        C4[routes/performanceTableRoutes.js]
    end
    
    subgraph "Controllers"
        D1[controllers/levelController.js]
        D2[controllers/trainingSessionController.js]
        D3[controllers/performanceTableController.js]
    end
    
    subgraph "Models"
        G1[models/trainingSession.js]
        G2[models/performanceTable.js]
    end
    
    subgraph "External Clients"
        I1[clients/ApiClient.js]
    end
    
    A --> C1
    A --> H1
    
    C1 --> C2
    C1 --> C3
    C1 --> C4
    
    C2 --> D1
    C3 --> D2
    C4 --> D3
    
    D1 --> G1
    D2 --> G1
    D3 --> G2
    
    G1 --> H1
    G2 --> H1
    
    H1 --> H2
    H1 --> H3
    
    D1 --> I1
    D2 --> I1
    D3 --> I1
    
    I1 --> H3
```

## Directory Structure

```
inhibitory-control-backend/
├── server.js                  # Application entry point
├── package.json               # Project metadata and dependencies
├── .env                       # Environment variables
├── src/                       # Source code
│   ├── routes/                # API route definitions
│   │   ├── index.js           # Main router
│   │   ├── levelRoutes.js     # Level-related routes
│   │   ├── trainingSessionRoutes.js # Training session routes
│   │   └── performanceTableRoutes.js # Performance table routes
│   ├── controllers/           # Request handlers
│   │   ├── levelController.js
│   │   ├── trainingSessionController.js
│   │   └── performanceTableController.js
│   ├── services/              # Business logic
│   ├── repositories/          # Data access layer
│   ├── models/                # Data models
│   │   ├── trainingSession.js
│   │   └── performanceTable.js
│   ├── config/                # Configuration
│   │   ├── sequelize.js       # Database connection
│   │   ├── database.js        # Database configuration
│   │   └── logger.js          # Logging configuration
│   └── clients/               # External API clients
│       └── ApiClient.js       # Generic API client
├── logs/                      # Log files
├── test/                      # Test files
└── docker-compose.yml         # Docker configuration
```