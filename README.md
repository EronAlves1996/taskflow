# TaskFlow API

## Concept

TaskFlow API is a scalable, asynchronous file processing service designed to handle text-based file operations through a modular pipeline architecture. The system accepts file uploads, offloads processing to background workers via a job queue, and provides status tracking for asynchronous operations. Built on Node.js's event-driven architecture, it efficiently manages I/O-bound operations without blocking the main thread.

## Current Status

**Version 0.7.0** - Asynchronous Job Queue Integration  
Implemented a Redis-backed job queue using BullMQ and refactored data models to align with TypeScript best practices:

- ✅ **BullMQ** integration for background processing
- ✅ **Redis** connection and configuration (via `ioredis`)
- ✅ **Job Worker** implementation with dynamic processor instantiation
- ✅ **Interface-based Data Modeling** for Job payloads (avoiding Class pitfalls)
- ✅ **Arrow Functions** in Worker to preserve `this` context
- ✅ File persistence to local disk (`/tmp`)
- ✅ Docker Compose configuration for Redis
- ✅ TypeBox integration for request schema validation
- ✅ **Abstract processor base class** with inheritance
- ✅ **Metadata-Driven Processor Discovery** using `reflect-metadata`
- ✅ Structured logging with Winston integration
- ⚠️ **Known Issues**:
  - File saving has a race condition (see Roadmap).
  - Typo: `processorAtributes` vs `Attributes`.
  - Typo: Extra space in `"PROCESSING "` status type.

## Development Progress

### ✅ **Phase 1: Core Processing Framework** - COMPLETED

- Node.js project with TypeScript (Native ESM)
- **Abstract base class architecture** for processors
- Runtime enforcement of abstract patterns using ES6 metaproperties
- Pipeline composition system with ES6 rest parameters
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

```typescript
// src/jobs/types.ts
export interface JobData {
  fileName: string;
  targetProcessor: string;
  processorAtributes: Record<string, any>; // Note: Typo to be fixed
}

export type JobStatus = "PENDING" | "PROCESSING " | "COMPLETED" | "FAILED";
```

**2. Preserving Context with Arrow Functions**
The Job Worker requires a callback. Using a standard method reference would lose the class context (`this`). We use an arrow function to ensure the logger and registry are accessible.

```typescript
// src/workers/FileProcessorWorker.ts
class FileProcessorWorker {
  constructor() {
    this.worker = new Worker("file-processor", (job) => this.processJob(job), {
      connection: getConnection(),
    });
  }

  private async processJob(job: Job<JobData>) {
    const ctor = ProcessorRegistry.resolve(job.data.targetProcessor);
    // ...
  }
}
```

### Metadata-Driven Discovery

We utilize a decorator-based metadata system to allow the application to discover and instantiate processors dynamically at runtime.

```typescript
// src/processors/processor-registry.ts

export function ProcessorDefinition(name: string): ClassDecorator {
  return function (constructor) {
    Reflect.defineMetadata("processor:definition", name, constructor);
  };
}

export class ProcessorRegistry {
  private static registry: Map<string, ProcessorConstructor> = new Map();

  static register(processor: unknown) {
    const metadata = Reflect.getMetadata("processor:definition", processor);
    if (metadata) {
      this.registry.set(metadata, processor as ProcessorConstructor);
    }
  }

  static resolve(name: string) {
    return this.registry.get(name);
  }
}
```

## Project Structure

```
taskflow-api/
├── docker-compose.yml       # NEW: Redis service configuration
├── src/
│   ├── config.ts
│   ├── file/
│   │   ├── queue.ts        # NEW: Job queue producer logic
│   │   ├── routes.ts       # UPDATED: Queues jobs on upload
│   │   └── validators/
│   ├── http/
│   │   ├── error-handler.ts
│   │   └── exception/
│   ├── jobs/               # NEW: Job type definitions
│   │   └── types.ts
│   ├── o11y/
│   │   └── logger.ts
│   ├── processors/
│   │   ├── __tests__/
│   │   ├── Pipeline.ts
│   │   ├── Processor.ts
│   │   ├── processor-registry.ts
│   │   └── ...
│   ├── redis.ts            # NEW: Redis connection management
│   ├── routes.ts
│   ├── workers/            # NEW: Background job consumers
│   │   └── FileProcessorWorker.ts
│   └── index.ts
├── package.json
└── README.md
```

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
```

## Development Principles

1.  **Progressive Enhancement**: Features built incrementally with working software at each phase.
2.  **Type Safety**: TypeScript with generics and abstract classes for flexible processing.
3.  **Runtime Safety**: Using ES6 metaproperties, decorators, and reflection to enforce architectural rules.
4.  **Test-Driven Development**: Comprehensive test coverage from early stages.
5.  **Modular Architecture**: Plug-in processors and extensible pipeline design.
6.  **Correct Data Modeling**: Using Interfaces for JSON data and Classes for behavior/logic.
7.  **Async Safety**: Correctly handling `this` context and Promise chains in asynchronous environments.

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
