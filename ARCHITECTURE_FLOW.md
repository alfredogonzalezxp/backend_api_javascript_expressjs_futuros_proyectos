# Backend Application Flow

This document describes how data and control move through the system, from the entry point to the PostgreSQL database and back to the client.

## Request Life Cycle

The following diagram illustrates the flow of a typical authenticated request:

```mermaid
sequenceDiagram
    participant Client
    participant Server as server.js
    participant App as app.js
    participant Auth as auth.middleware.js
    participant Router as index.routes.js
    participant Controller as user.controller.js
    participant Service as user.service.js
    participant Repository as user.repo.js
    participant DB as PostgreSQL

    Client->>Server: HTTP Request (with Bearer Token)
    Server->>App: Pass to Express Instance
    
    rect rgb(230, 240, 255)
        Note right of App: Security Layer (Helmet, CORS)
        App->>Auth: Verify JWT Token
        Auth-->>App: Token Valid (req.user set)
    end

    App->>Router: Routing Logic
    Router->>Controller: Match Route (e.g., Get Profile)
    
    rect rgb(240, 240, 240)
        Note right of Controller: Validation Layer
        Controller->>Middlewares: validate(schema)
        Middlewares-->>Controller: Success
    end

    Controller->>Service: Execute Business Logic
    Service->>Repository: Query Data
    Repository->>DB: SQL Execution (pg Pool)
    DB-->>Repository: Result Set
    
    Repository-->>Service: Model Object
    Service-->>Controller: Result
    Controller->>Controller: ApiResponse.success()
    Controller-->>Client: HTTP 200 OK (JSON)
```

## Setup & Initialization Flow

When the application starts (`npm run dev`):

1.  **`env.js`**: Validates all environment variables (PORT, DB_URL, JWT_SECRET) using **Zod**.
2.  **`server.js`**:
    - Starts the Express application.
    - Calls `connectDB()` in `src/config/db.js`.
3.  **`db.js`**: Establishes a connection to PostgreSQL.
4.  **`dbInitializer.js`**: 
    - Ensures the `users` table exists.
    - Seeds the initial Admin user if the database is empty.

## Layer Responsibilities

### ⚙️ Config & Core (`src/config/`)
- **`env.js`**: Centralized, type-safe environment configuration.
- **`db.js`**: PostgreSQL connection pool management.
- **`dbInitializer.js`**: Schema synchronization and data seeding.
- **`logger.js`**: Performance-optimized logging (Pino).

### 🛣️ Routes (`src/routes/`)
- Defines the API surface area.
- Applies **Authentication** and **Validation** middlewares per route.

---- Here -----------
so in the case of /health index.routes.js is 
declared the the healthroutes and this says
that the router.get('/', healthController.getHealth); in root will be /api/health  with this result return ApiResponse.success(res, { uptime: process.uptime() }, 'System is healthy');
isnt?
Yes, exactly! You have it completely right.
And returns this
Returned information:
    {
      "statusCode": 200,
      "success": true,
      "message": "System is healthy",
      "data": {
        "uptime": 245.81
      }
    }

---------------------------------------





### 🎮 Controllers (`src/controllers/`)
- Intermediary between HTTP and Business Logic.
- Standardizes output using `ApiResponse`.
- Uses `asyncHandler` to eliminate global error handling boilerplate.

### 🧠 Services (`src/services/`)
- **Business Logic Layer**: Where rules are applied (e.g., password hashing, permission checks).
- agnostic to the delivery mechanism (Express).

### 📁 Repositories (`src/repositories/`)
- **Data Access Layer**: Direct SQL queries using `pg`.
- Encapsulates database schema knowledge.

### 🛡️ Security & Utilities
- **`auth.middleware.js`**: Protects routes using JWT verification.
- **`token.js`**: Centralized JWT signing and verification.
- **`validate.middleware.js`**: Prevents invalid data from reaching the service layer.
