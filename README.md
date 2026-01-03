# TaskFlow API

## Concept

TaskFlow API is a scalable, asynchronous file processing service designed to handle text-based file operations through a modular pipeline architecture. The system accepts file uploads, offloads processing to background workers via a job queue, and provides status tracking for asynchronous operations. Built on Node.js's event-driven architecture, it efficiently manages I/O-bound operations without blocking the main thread.

## Current Status

**Version 0.7.2** - Robust Worker State Management & DTO Standardization  
Improved the reliability of the asynchronous job worker by implementing state persistence and robust error handling. Standardized public API contracts using utility types.

- ✅ **Fluent Interface** for `Pipeline` class (`.add().add()`)
- ✅ **Polymorphic `this`** types to support Pipeline subclassing
- ✅ **Configuration Object Pattern** for Processors
- ✅ **BullMQ** integration with State Persistence (`job.updateData`)
- ✅ **Redis** connection and configuration (via `ioredis`)
- ✅ **Metadata-Driven Processor Discovery** using `reflect-metadata`
- ✅ **Robust Error Handling** in Workers (Structured Logging)
- ✅ **Type-Safe DTOs** using `Pick` and `Omit` utility types

## Development Progress

### ✅ **Phase 1: Core Processing Framework** - COMPLETED

- Node.js project with TypeScript (Native ESM)
- **Abstract base class architecture** for processors
- **Fluent Pipeline Interface** with **Polymorphic `this`** types
- Runtime enforcement of abstract patterns using ES6 metaproperties
- Configuration system with default parameter values
- Structured logging and observability
- Unicode-aware text processing
- ES6 regular expression processor with sticky flag
- Comprehensive test coverage

### ✅ **Phase 2: HTTP API & File Operations** - COMPLETED

- **Fastify** framework configuration
- HTTP server with health check and lifecycle management
- File upload endpoint (`POST /api/v1/file`) with validation
- Custom exception hierarchy (`BaseHttpException`, `BadRequestException`)
- Route versioning structure (`/api/v1/`)
- Multipart file stream processing

### ✅ **Phase 2.5: Architecture & Discovery** - COMPLETED

- **Processor Registry System**: Implemented a static class to manage processor availability.
- **Reflection Integration**: Used `reflect-metadata` to attach nominal identities to classes.
- **Auto-Discovery**: Application startup automatically scans and registers processor modules.

### 📋 **Phase 3: Asynchronous Job Management** - LOGIC COMPLETE, API PENDING

- **Job Queue System**: BullMQ configured with Redis.
- **State Persistence**: Worker updates job status (`PENDING` -> `PROCESSING` -> `COMPLETED`/`FAILED`) in Redis using `job.updateData`.
- **Error Handling**: Worker includes `try/catch` blocks with structured logging for failed jobs.
- **Data Modeling**: Defined `JobData` interface and `JobStatusResponse` DTO using `Pick`/`Omit`.
- **Pending**: `GET /api/v1/jobs/:id` HTTP Endpoint to retrieve the status.

## Recent Implementation Highlights

### Robust Worker State Management

Transitioned the worker from a "fire-and-forget" processor to a state-aware system.

**1. State Persistence**
Previously, status changes were local to the worker memory. Now, every state transition (`PROCESSING`, `COMPLETED`, `FAILED`) is persisted to Redis immediately via `job.updateData()`. This ensures that the status is accurate even if the worker crashes or restarts.

**2. Error Observability**
Replaced silent failures with explicit error capturing. The worker now catches exception objects, logs them with context (Job ID, Error message), and sets the job status to `FAILED` in the queue.

### Type-Safe Public API Contracts

To prepare for the status retrieval endpoint, we utilized TypeScript Utility Types to separate internal data from public responses.

**1. `Pick` Helper**
The `JobStatusResponse` interface is derived from `JobData` using `Pick<JobData, "status" | "fileName">`. This ensures the API exposes only the fields necessary for the client.

**2. Discriminated Unions**
Replaced loose strings for `JobStatus` with a strict union type (`"PENDING" | "PROCESSING" | "COMPLETED" | "FAILED"`). This enforces compile-time safety against typos (e.g., `"PROCESSING "`) and invalid states.

## Next Steps & Roadmap

### Immediate Fixes (Technical Debt)

**1. Resolve Race Condition in File Saving**:

- **Problem**: In `src/file/routes.ts`, `saveFileToDisk` calls `pipeline` but does not return or await the Promise.
- **Impact**: The job is added to the queue before the file is fully written to disk, causing the Worker to fail (File Not Found).
- **Action**: Add `await` before `pipeline(...)` in `saveFileToDisk`.

### Refinements & Technical Debt

**Strict Polymorphism Implementation**:

- **Explicit Return Type**: Explicitly annotate the `Pipeline.add` method return type as `: this` (currently implicit) to guarantee compiler enforcement of polymorphism.
- **Subclass Test**: Create a unit test that extends `Pipeline` and verifies that method chaining returns the Subclass type, not the base `Pipeline` type.

### Phase 3 Completion (Implementation Gap)

- **Status Endpoint**: Create `GET /api/v1/jobs/:id`. The worker is already persisting the data; this step only requires adding the HTTP route to return the `JobStatusResponse`.

### Near-term Roadmap

- **Capabilities Discovery API**: Expose `ProcessorRegistry.getAll()` via a public endpoint to allow clients to query available transformations.
- API Documentation (Swagger/OpenAPI)
- CI/CD pipeline setup
- Performance benchmarking of the Fastify server

## Contributing

Contribution guidelines:

- Conventional commits format
- Test coverage for new features (minimum 80%)
- TypeScript strict mode compliance
- Unicode-aware text handling for text processors
- Modular, reusable component design
- Leverage ES6+ language features where appropriate
- Use decorators to define metadata for processors intended for dynamic discovery

---

_This project is under active development. Features and architecture evolve based on implementation discoveries and requirements refinement._
