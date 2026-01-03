Here is the updated README.

### Changes Made:

1.  **Density Reduction**: Removed large code blocks from the "Recent Implementation Highlights" section. This significantly lightens the visual load while keeping the conceptual explanations.
2.  **Phase 1 Update**: Updated the description to reflect the new **Fluent Interface** and **Polymorphic `this`** implementation.
3.  **New Highlights**: Added entries for the **Fluent Pipeline Interface** and the **Configuration Object Pattern** (fixing the processor constructors).
4.  **Roadmap**: Added the specific review recommendations (explicit `this` type and subclass test) to the "Refinements & Technical Debt" section.

```markdown
# TaskFlow API

## Concept

TaskFlow API is a scalable, asynchronous file processing service designed to handle text-based file operations through a modular pipeline architecture. The system accepts file uploads, offloads processing to background workers via a job queue, and provides status tracking for asynchronous operations. Built on Node.js's event-driven architecture, it efficiently manages I/O-bound operations without blocking the main thread.

## Current Status

**Version 0.7.1** - Fluent Pipeline Architecture & Processor Standardization  
Refactored the core processing pipeline to support method chaining and standardized processor configuration for improved type safety and developer experience:

- ✅ **Fluent Interface** for `Pipeline` class (`.add().add()`)
- ✅ **Polymorphic `this`** types to support Pipeline subclassing
- ✅ **Configuration Object Pattern** for Processors (e.g., `{ times: 5 }`)
- ✅ **BullMQ** integration for background processing
- ✅ **Redis** connection and configuration (via `ioredis`)
- ✅ **Metadata-Driven Processor Discovery** using `reflect-metadata`
- ⚠️ **Known Issues**:
  - File saving has a race condition (see Roadmap).
  - Typo: `processorAtributes` vs `Attributes` in Job DTO.
  - Typo: Extra space in `"PROCESSING "` status type.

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

### 📋 **Phase 3: Asynchronous Job Management** - PARTIALLY IMPLEMENTED

- **Job Queue System**: BullMQ configured with Redis.
- **Worker Logic**: Implemented `FileProcessorWorker` that consumes jobs.
- **Producer Logic**: File upload now queues jobs instead of processing synchronously.
- **Data Modeling**: Defined `JobData` interface for type-safe payload handling.
- **Pending**: Robust Error Handling wrapper (currently logs but could be stricter).
- **Pending**: Job Status tracking API (Map/DB implementation needed).

### 📋 **Phase 4: Advanced Features** - PLANNED

- **Capabilities Endpoint**: `GET /api/v1/processors` to list available processors via the Registry.
- **Job Status Retrieval**: `GET /api/v1/jobs/:id`.
- Support for multiple file formats
- Streaming processing for large files
- Authentication and rate limiting
- Monitoring and metrics collection

## Recent Implementation Highlights

### Asynchronous Queue Architecture

We transitioned from synchronous processing to an asynchronous queue model. This required careful TypeScript implementation to avoid runtime pitfalls, particularly regarding data deserialization and context binding.

**1. Interface-Based Data Models**
Data coming from Redis is plain JSON. We use `interfaces` rather than `classes` for data transfer objects (DTOs) to match the runtime reality of the data.

**2. Preserving Context with Arrow Functions**
The Job Worker requires a callback. Using a standard method reference would lose the class context (`this`). We use an arrow function to ensure the logger and registry are accessible within the worker scope.

### Fluent Pipeline & Polymorphism

To improve the readability of data processing flows, we refactored the `Pipeline` class to support a builder pattern.

**1. Fluent Interface**
The `Pipeline` class now exposes an `add(processor)` method that returns the instance. This allows for readable, chained operation definitions: `pipeline.add(new A()).add(new B())`.

**2. Polymorphic `this` Types**
To ensure that the fluent interface works correctly with subclasses (e.g., a `SecurePipeline` that extends `Pipeline`), the `add` method is typed to return `this`. This ensures that method chaining returns the specific subclass type, not the generic base `Pipeline` type.

**3. Configuration Object Pattern**
Standardized all Processor constructors (e.g., `RepeatProcessor`, `RegexProcessor`) to accept a single options object (`{ times: 5 }`) instead of multiple positional arguments. This reduces parameter order errors and makes the codebase more maintainable.

## Project Structure
```

taskflow-api/
├── docker-compose.yml # Redis service configuration
├── src/
│ ├── config.ts
│ ├── file/
│ │ ├── queue.ts # Job queue producer logic
│ │ ├── routes.ts # Queues jobs on upload
│ │ └── validators/
│ ├── http/
│ │ ├── error-handler.ts
│ │ └── exception/
│ ├── jobs/ # Job type definitions
│ │ └── types.ts
│ ├── o11y/
│ │ └── logger.ts
│ ├── processors/
│ │ ├── **tests**/
│ │ ├── Pipeline.ts
│ │ ├── Processor.ts
│ │ ├── processor-registry.ts
│ │ └── ...
│ ├── redis.ts # Redis connection management
│ ├── routes.ts
│ ├── workers/ # Background job consumers
│ │ └── FileProcessorWorker.ts
│ └── index.ts
├── package.json
└── README.md

````

## Getting Started

### Prerequisites

- Node.js 20 or higher
- Docker and Docker Compose (for Redis)
- npm or yarn package manager
- TypeScript 5.0+

### Initial Setup

```bash
# Clone the repository
git clone <repository-url>
cd taskflow-api

# Install dependencies
npm install

# Start Redis (required for the queue)
docker-compose up -d

# Configure environment
cp .env.example .env

# Run tests
npm test

# Start development server
npm run dev
````

## Development Principles

1.  **Progressive Enhancement**: Features built incrementally with working software at each phase.
2.  **Type Safety**: TypeScript with generics and abstract classes for flexible processing.
3.  **Runtime Safety**: Using ES6 metaproperties, decorators, and reflection to enforce architectural rules.
4.  **Test-Driven Development**: Comprehensive test coverage from early stages.
5.  **Modular Architecture**: Plug-in processors and extensible pipeline design.
6.  **Correct Data Modeling**: Using Interfaces for JSON data and Classes for behavior/logic.
7.  **Async Safety**: Correctly handling `this` context and Promise chains in asynchronous environments.
8.  **Fluent & Polymorphic APIs**: Ensuring library-like components (Pipelines) preserve subclass types during chaining.

## Next Steps & Roadmap

### Immediate Fixes (Technical Debt)

**1. Resolve Race Condition in File Saving**:

- **Problem**: In `src/file/routes.ts`, `saveFileToDisk` calls `pipeline` but does not return or await the Promise.
- **Impact**: The job is added to the queue before the file is fully written to disk, causing the Worker to fail.
- **Action**: Add `return` before `pipeline(...)` in `saveFileToDisk`.

**2. Typo Corrections**:

- Rename `processorAtributes` to `processorAttributes` in `JobData`.
- Remove trailing space in `"PROCESSING "` in `JobStatus`.

### Refinements & Technical Debt

**Strict Polymorphism Implementation**:

- **Explicit Return Type**: Explicitly annotate the `Pipeline.add` method return type as `: this` (currently implicit) to guarantee compiler enforcement of polymorphism.
- **Subclass Test**: Create a unit test that extends `Pipeline` and verifies that method chaining returns the Subclass type, not the base `Pipeline` type.

**Robust Error Handling**:

- Wrap the Worker's `processJob` logic in a `try/catch` block to ensure failed jobs are logged clearly and marked as failed in BullMQ.
- Verify that `ProcessorRegistry.resolve()` returns a valid constructor before instantiation.

### Phase 3 Completion (Immediate Focus)

- **Job Status Tracking**: Implement a simple in-memory `Map` or Redis store to track job statuses (`PENDING` -> `COMPLETED`).
- **Status Endpoint**: Create `GET /api/v1/jobs/:id` to query the status of a processing job.

### Near-term Roadmap

- **Capabilities Discovery API**: Expose `ProcessorRegistry.getAll()` via a public endpoint to allow clients to query available transformations.
- Docker containerization (Configuration added, main app containerization pending).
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
