# C4 Diagrams for Inhibitory Control Backend

This document contains C4 diagrams for the Inhibitory Control Backend application, illustrating its architecture at different levels of abstraction.

## Context Diagram

```mermaid
C4Context
    title System Context Diagram for Inhibitory Control Backend

    Person(student, "Student", "A student using the Inhibitory Control training application")

    Enterprise_Boundary(b0, "Inhibitory Control System") {
        System(inhibitoryControlBackend, "Inhibitory Control Backend", "Provides APIs for managing training sessions, levels, and performance metrics")
        System(frontendApp, "Frontend Application", "User interface for students to interact with the Inhibitory Control training")
    }

    System_Ext(database, "PostgreSQL Database", "Stores training sessions, performance metrics, and level data")

    Rel(student, frontendApp, "Uses", "HTTPS")
    Rel(frontendApp, inhibitoryControlBackend, "Consumes API", "JSON/HTTPS")
    Rel(inhibitoryControlBackend, database, "Reads from and writes to", "SQL")

    UpdateRelStyle(student, frontendApp, $textColor="blue", $lineColor="blue")
    UpdateRelStyle(frontendApp, inhibitoryControlBackend, $textColor="green", $lineColor="green")
    UpdateRelStyle(inhibitoryControlBackend, database, $textColor="red", $lineColor="red")
```

## Container Diagram

```mermaid
C4Container
    title Container Diagram for Inhibitory Control Backend

    Person(student, "Student", "A student using the Inhibitory Control training application")

    System_Boundary(inhibitoryControlSystem, "Inhibitory Control System") {
        Container(frontendApp, "Frontend Application", "JavaScript, React", "Provides the user interface for students to interact with the Inhibitory Control training")

        Container_Boundary(backendBoundary, "Inhibitory Control Backend") {
            Container(apiApplication, "API Application", "Node.js, Express", "Provides APIs for managing training sessions, levels, and performance metrics")
            ContainerDb(database, "Database", "PostgreSQL", "Stores training sessions, performance metrics, and level data")
        }
    }

    Rel(student, frontendApp, "Uses", "HTTPS")
    Rel(frontendApp, apiApplication, "Consumes API", "JSON/HTTPS")
    Rel(apiApplication, database, "Reads from and writes to", "SQL/Sequelize ORM")

    UpdateRelStyle(student, frontendApp, $textColor="blue", $lineColor="blue")
    UpdateRelStyle(frontendApp, apiApplication, $textColor="green", $lineColor="green")
    UpdateRelStyle(apiApplication, database, $textColor="red", $lineColor="red")
```

## Component Diagram

```mermaid
C4Component
    title Component Diagram for Inhibitory Control Backend

    Container(frontendApp, "Frontend Application", "JavaScript, React", "Provides the user interface for students to interact with the Inhibitory Control training")

    Container_Boundary(apiApplication, "API Application") {
        Component(routesComponent, "Routes", "Express Router", "Defines API endpoints and routes requests to appropriate controllers")
        Component(controllersComponent, "Controllers", "JavaScript", "Handles HTTP requests and responses")
        Component(servicesComponent, "Services", "JavaScript", "Implements business logic")
        Component(repositoriesComponent, "Repositories", "JavaScript", "Provides data access layer")
        Component(modelsComponent, "Models", "Sequelize", "Defines data structures and relationships")
        Component(apiClientComponent, "API Client", "Axios", "Consumes external APIs")
        Component(configComponent, "Configuration", "JavaScript", "Manages application configuration")
        Component(loggingComponent, "Logging", "Winston", "Handles application logging")
    }

    ContainerDb(database, "Database", "PostgreSQL", "Stores training sessions, performance metrics, and level data")
    System_Ext(externalApis, "External APIs", "Third-party services consumed by the application")

    Rel(frontendApp, routesComponent, "Makes API calls to", "JSON/HTTPS")
    Rel(routesComponent, controllersComponent, "Routes requests to", "Function calls")
    Rel(controllersComponent, servicesComponent, "Uses", "Function calls")
    Rel(servicesComponent, repositoriesComponent, "Uses", "Function calls")
    Rel(repositoriesComponent, modelsComponent, "Uses", "Function calls")
    Rel(modelsComponent, database, "Reads from and writes to", "SQL/Sequelize ORM")
    Rel(servicesComponent, apiClientComponent, "Uses", "Function calls")
    Rel(apiClientComponent, externalApis, "Consumes", "HTTPS")
    Rel(configComponent, modelsComponent, "Configures", "Function calls")
    Rel_Back(loggingComponent, apiApplication, "Provides logging for", "Function calls")

    UpdateRelStyle(frontendApp, routesComponent, $textColor="green", $lineColor="green")
    UpdateRelStyle(modelsComponent, database, $textColor="red", $lineColor="red")
    UpdateRelStyle(apiClientComponent, externalApis, $textColor="purple", $lineColor="purple")
```

## Code Diagram

```mermaid
classDiagram
    class TrainingSession {
        +UUID id
        +TEXT student
        +TEXT documentId
        +createSession()
        +getSessionById(id)
        +updateSession(id, data)
        +deleteSession(id)
    }

    class PerformanceTable {
        +UUID id
        +UUID session
        +UUID level
        +SMALLINT correctAnswers
        +SMALLINT errors
        +SMALLINT brainsObtained
        +BOOLEAN passed
        +DOUBLE reactionTime
        +STRING playedTime
        +DATE startTime
        +DATE endTime
        +TEXT studentDocumentNumber
        +createPerformance()
        +getPerformanceBySession(sessionId)
        +updatePerformance(id, data)
    }

    class Level {
        +UUID id
        +STRING name
        +STRING description
        +INTEGER difficulty
        +BOOLEAN isActive
        +getAvailableLevels()
        +getLevelById(id)
    }

    class ApiClient {
        +constructor(baseURL, defaultHeaders)
        +get(endpoint, params, headers)
        +post(endpoint, data, params, headers)
        +put(endpoint, data, params, headers)
        +delete(endpoint, params, headers)
        -_handleError(error)
    }

    class Service {
        +constructor(repository)
        +processData(data)
        +validateInput(input)
    }

    class Repository {
        +constructor(model)
        +findAll()
        +findById(id)
        +create(data)
        +update(id, data)
        +delete(id)
    }

    TrainingSession "1" -- "*" PerformanceTable : has
    PerformanceTable "*" -- "1" Level : references
    Service --> Repository : uses
    Service --> ApiClient : uses
    Repository --> TrainingSession : manages
    Repository --> PerformanceTable : manages
    Repository --> Level : manages
```
