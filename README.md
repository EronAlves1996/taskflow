# TaskFlow API

## Concept

TaskFlow API is a scalable, asynchronous file processing service designed to handle text-based file operations through a modular pipeline architecture. The system accepts file uploads, processes them through configurable transformation chains, and provides status tracking for asynchronous operations. Built on Node.js's event-driven architecture, it efficiently manages I/O-bound operations without blocking the main thread.

## Current Status

**Version 0.6.0** - Metadata-Driven Discovery & ESM Migration  
Implemented a dynamic processor registry using Reflection and Decorators, and migrated the project to native ESM modules:

- ✅ Vitest testing framework configured
- ✅ **Abstract processor base class** with inheritance
- ✅ **Runtime instantiation safety** using `new.target`
- ✅ Configurable processing pipelines with ES6 features
- ✅ **Metadata-Driven Processor Discovery** using `reflect-metadata`
- ✅ **Decorator-based configuration** (`@ProcessorDefinition`)
- ✅ **Static Registry Class** for dynamic resolution
- ✅ **Auto-discovery system** for processors at startup
- ✅ Text transformations (uppercase, reverse, repeat, word count)
- ✅ Unicode character count processor
- ✅ ES6 Regex processor with sticky flag support
- ✅ Pipeline configuration with ES6 default parameters
- ✅ Rest parameters for flexible processor composition
- ✅ Structured logging with Winston integration
- ✅ **Fastify** HTTP server framework configuration
- ✅ **File upload endpoint** with multipart support (`/api/v1/file`)
- ✅ **ES6 Block-Level Functions** for strictly scoped validation strategies
- ✅ **Structured Error Handling** with custom HTTP exceptions
- ✅ Environment-based configuration (Port, Log Level)
- ✅ **Migrated to `tsx`** for native ESM support

## Development Progress

### ✅ **Phase 1: Core Processing Framework** - COMPLETED

- Node.js project with TypeScript (Native ESM)
- **Abstract base class architecture** for processors
- Runtime enforcement of abstract patterns using ES6 metaproperties
- Pipeline composition system with ES6 rest parameters
- Configuration system with default parameter values
- Structured logging and observability
- Error handling with configurable callbacks
- Unicode-aware text processing
- ES6 regular expression processor with sticky flag
- Comprehensive test coverage

### ✅ **Phase 2: HTTP API & File Operations** - COMPLETED

- **Fastify** framework configuration
- HTTP server with health check and lifecycle management
- File upload endpoint (`POST /api/v1/file`) with validation
- **ES6 Block-Level Functions** for encapsulating file type validators
- Custom exception hierarchy (`BaseHttpException`, `BadRequestException`)
- Route versioning structure (`/api/v1/`)
- Multipart file stream processing

### ✅ **Phase 2.5: Architecture & Discovery** - COMPLETED

- **Processor Registry System**: Implemented a static class to manage processor availability.
- **Reflection Integration**: Used `reflect-metadata` to attach nominal identities to classes.
- **Auto-Discovery**: Application startup automatically scans and registers processor modules.

### 📋 **Phase 3: Asynchronous Job Management** - IN PROGRESS

- **Immediate**: Integrate file upload content with the `Pipeline` processors.
- Job queue system for background processing.
- **Job Worker**: Implement the worker logic utilizing `ProcessorRegistry.resolve()` for dynamic processor instantiation.
- Job status tracking endpoints.
- Webhook/callback support for job completion.
- Result storage and retrieval.

### 📋 **Phase 4: Advanced Features** - PLANNED

- **Capabilities Endpoint**: `GET /api/v1/processors` to list available processors via the Registry.
- Support for multiple file formats
- Streaming processing for large files
- Authentication and rate limiting
- Monitoring and metrics collection

## Recent Implementation Highlights

### Metadata-Driven Discovery

We implemented a decorator-based metadata system to allow the application to discover and instantiate processors dynamically at runtime. This solves the challenge of erased TypeScript types in asynchronous job environments.

```typescript
// src/processors/processor-registry.ts

// Decorator to define nominal metadata
export function ProcessorDefinition(name: string): ClassDecorator {
  return function (constructor) {
    Reflect.defineMetadata("processor:definition", name, constructor);
  };
}

// Static Registry for resolution
export class ProcessorRegistry {
  private static registry: Map<string, ProcessorConstructor> = new Map();

  static register(processor: unknown) {
    // ... validation logic ...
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

### Application Usage

Processors are now decorated and auto-discovered on startup:

```typescript
// src/processors/UppercaseProcessor.ts
@ProcessorDefinition("uppercase")
export class UppercaseProcessor extends Processor<string> {
  process(text: string) {
    return text.toUpperCase();
  }
}

// src/index.ts
// The application automatically registers this class.
// Later, a Job Worker can retrieve it via:
const ProcessorClass = ProcessorRegistry.resolve("uppercase");
const instance = new ProcessorClass();
```

### ES6 Block-Level Functions in Validation

The file validation system leverages ES6 block-level scoping to ensure that validation logic exists only within the specific conditional context where it is relevant.

```typescript
// src/file/validators/FieldValidationStrategy.ts
export async function validateUploadedFile(
  { filename }: MetadataOptions,
  buffer: MultipartFile["file"]
) {
  const ext = path.extname(filename);

  if (ext === ".txt") {
    // Strictly scoped validation logic
    function checkBufferTextPlain(_: MultipartFile["file"]) {
      return true;
    }
    return checkBufferTextPlain(buffer);
  }
  // ...
}
```

### Abstract Base Classes & Runtime Safety

We utilize ES6 classes and the `new.target` metaproperty to enforce architectural rules at runtime.

```typescript
// src/processors/Processor.ts
export abstract class Processor<T = string> {
  constructor() {
    if (new.target === Processor) {
      throw new Error(
        "Invalid instantiation: cannot instantiate abstract class Processor directly"
      );
    }
  }
  abstract process(text: string): T;
}
```

## Project Structure

```
taskflow-api/
├── src/
│   ├── config.ts              # Environment configuration
│   ├── file/                  # File handling logic
│   │   ├── routes.ts         # File upload endpoints
│   │   └── validators/       # Validation strategies
│   ├── http/                 # HTTP layer utilities
│   │   ├── error-handler.ts # Global error handler
│   │   └── exception/        # Custom HTTP exceptions
│   ├── o11y/                  # Observability utilities
│   │   └── logger.ts
│   ├── processors/            # Processing modules
│   │   ├── __tests__/
│   │   ├── Pipeline.ts
│   │   ├── Processor.ts
│   │   ├── processor-registry.ts # NEW: Discovery & Registry logic
│   │   └── ...
│   ├── routes.ts              # Top-level API routing
│   └── index.ts              # Application entry point
├── .env.example              # Environment variables template
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 20 or higher
- npm or yarn package manager
- TypeScript 5.0+

### Initial Setup

```bash
# Clone the repository
git clone <repository-url>
cd taskflow-api

# Install dependencies
npm install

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
6.  **Modern JavaScript**: Leveraging ES6+ features including block-level functions, rest parameters, and metaproperties.
7.  **Decoupled Discovery**: System components discover capabilities dynamically rather than relying on hard-coded imports.

## Next Steps & Roadmap

### Immediate Focus (Phase 3 - Integration)

- **Job Worker Logic**: Implement the background job consumer that pulls messages from a queue and utilizes `ProcessorRegistry.resolve(name)` to instantiate processors dynamically.
- **Job Queue**: Integrate a queue system (e.g., BullMQ) to handle processing asynchronously.
- **Status Tracking**: Create endpoints (`GET /api/v1/jobs/:id`) to check processing status.

### Refinements & Technical Debt

**Robust File Validation**:

- Implement Magic Number validation to verify file types by binary header.
- Add binary detection for `.txt` files to prevent disguised binary uploads.

**TypeScript Strict Mode**:

- Audit the codebase to ensure full strict mode compliance (currently enabled).

### Near-term Roadmap

- **Capabilities Discovery API**: Expose `ProcessorRegistry.getAll()` via a public endpoint to allow clients to query available transformations.
- Docker containerization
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
