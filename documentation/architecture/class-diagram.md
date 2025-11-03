# Class Diagram for Inhibitory Control Backend

This document contains a detailed class diagram for the Inhibitory Control Backend application, illustrating the relationships between the main classes and models.

## Models Class Diagram

```mermaid
classDiagram
    class TrainingSession {
        +UUID id
        +TEXT student
        +TEXT documentId
        +tableName: obtenercontextoinicialuv
        +schema: cc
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
        +tableName: cuadrodesempeno
        +schema: ci
    }
    
    TrainingSession "1" -- "many" PerformanceTable : has
    
    note for TrainingSession "Represents a training session for a student"
    note for PerformanceTable "Tracks performance metrics for a student's attempt at a level"
```

## Application Classes Diagram

```mermaid
classDiagram
    class ApiClient {
        -axios client
        +constructor(baseURL, defaultHeaders)
        +get(endpoint, params, headers)
        +post(endpoint, data, params, headers)
        +put(endpoint, data, params, headers)
        +delete(endpoint, params, headers)
        -_handleError(error)
    }
    
    class LevelController {
        +getLevelData(req, res)
    }
    
    class TrainingSessionController {
        +getTrainingSession(req, res)
        +updateSessionResults(req, res)
    }
    
    class PerformanceTableController {
        +createPerformanceTable(req, res)
    }
    
    class Router {
        +use(path, router)
        +get(path, handler)
        +post(path, handler)
        +put(path, handler)
        +delete(path, handler)
    }
    
    Router --> LevelController : routes to
    Router --> TrainingSessionController : routes to
    Router --> PerformanceTableController : routes to
    
    LevelController ..> ApiClient : may use
    TrainingSessionController ..> ApiClient : may use
    PerformanceTableController ..> ApiClient : may use
    
    LevelController --> TrainingSession : uses
    TrainingSessionController --> TrainingSession : uses
    PerformanceTableController --> PerformanceTable : uses
```

## Database Schema Diagram

```mermaid
erDiagram
    TRAINING_SESSION ||--o{ PERFORMANCE_TABLE : "has"
    
    TRAINING_SESSION {
        UUID id PK
        TEXT student
        TEXT documentId
    }
    
    PERFORMANCE_TABLE {
        UUID id PK
        UUID session FK
        UUID level FK
        SMALLINT correctAnswers
        SMALLINT errors
        SMALLINT brainsObtained
        BOOLEAN passed
        DOUBLE reactionTime
        STRING playedTime
        DATE startTime
        DATE endTime
        TEXT studentDocumentNumber
    }
```