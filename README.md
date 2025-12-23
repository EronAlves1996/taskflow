# TaskFlow API

## Concept

TaskFlow API is a scalable, asynchronous file processing service designed to handle text-based file operations through a modular pipeline architecture. The system accepts file uploads, processes them through configurable transformation chains, and provides status tracking for asynchronous operations. Built on Node.js's event-driven architecture, it efficiently manages I/O-bound operations without blocking the main thread.

## Current Status

**Version 0.5.1** - HTTP API Layer & Scoped Validation  
Implemented the HTTP API layer using Fastify and enhanced validation logic with ES6 block-level scoping:

- ✅ Vitest testing framework configured
- ✅ **Abstract processor base class** with inheritance
- ✅ **Runtime instantiation safety** using `new.target`
- ✅ Configurable processing pipelines with ES6 features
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

## Development Progress

### ✅ **Phase 1: Core Processing Framework** - COMPLETED

- Node.js project with TypeScript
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

- **Fastify** framework configuration (switched from Express for performance)
- HTTP server with health check and lifecycle management
- File upload endpoint (`POST /api/v1/file`) with validation
- **ES6 Block-Level Functions** for encapsulating file type validators
- Custom exception hierarchy (`BaseHttpException`, `BadRequestException`)
- Route versioning structure (`/api/v1/`)
- Multipart file stream processing

### 📋 **Phase 3: Asynchronous Job Management** - IN PROGRESS

- **Immediate**: Integrate file upload content with the `Pipeline` processors
- Job queue system for background processing
- Job status tracking endpoints
- Webhook/callback support for job completion
- Result storage and retrieval

### 📋 **Phase 4: Advanced Features** - PLANNED

- Support for multiple file formats
- Streaming processing for large files
- Authentication and rate limiting
- Monitoring and metrics collection

## Recent Implementation Highlights

### ES6 Block-Level Functions in Validation

The file validation system leverages ES6 block-level scoping to ensure that validation logic exists only within the specific conditional context where it is relevant. This prevents namespace pollution and ensures logic isolation.

```typescript
// src/file/validators/FieldValidationStrategy.ts

export async function validateUploadedFile(
  { filename }: MetadataOptions,
  buffer: MultipartFile["file"]
) {
  if (filename.includes(".txt")) {
    // This function is strictly scoped to this block.
    // It cannot be accessed in the .json block below.
    function checkBufferTextPlain(_: MultipartFile["file"]) {
      return true;
    }
    return checkBufferTextPlain(buffer);
  }

  if (filename.includes(".json")) {
    // A distinct implementation scoped only to this block.
    async function checkBufferJson(buffer: MultipartFile["file"]) {
      const text = await buffer.text();
      try {
        JSON.parse(text);
        return true;
      } catch {
        return false;
      }
    }
    return await checkBufferJson(buffer);
  }

  throw new BadRequestException("Unsupported file type");
}
```

### Abstract Base Classes & Runtime Safety

We utilize ES6 classes and the `new.target` metaproperty to enforce architectural rules at runtime. The `Processor` class is an abstract base class that cannot be instantiated directly.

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
│   │       └── FieldValidationStrategy.ts
│   ├── http/                 # HTTP layer utilities
│   │   ├── ErrorHandler.ts   # Global error handler
│   │   └── exception/        # Custom HTTP exceptions
│   ├── o11y/                  # Observability utilities
│   │   └── logger.ts
│   ├── processors/            # Processing modules
│   │   ├── __tests__/
│   │   ├── Pipeline.ts
│   │   ├── Processor.ts
│   │   └── ...
│   ├── routes.ts              # Top-level API routing
│   └── index.ts              # Application entry point (Fastify)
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
3.  **Runtime Safety**: Using ES6 metaproperties and block-level scoping to enforce architectural rules.
4.  **Test-Driven Development**: Comprehensive test coverage from early stages.
5.  **Modular Architecture**: Plug-in processors and extensible pipeline design.
6.  **Modern JavaScript**: Leveraging ES6+ features including block-level functions, rest parameters, and metaproperties.

## Next Steps & Roadmap

### Immediate Focus (Phase 3 - Integration)

- **Pipeline Integration**: Pass validated file content from the HTTP handler to the existing `Pipeline` processors.
- **Job Queue**: Implement a queue (e.g., BullMQ) to handle processing asynchronously.
- **Status Tracking**: Create endpoints (`GET /api/v1/jobs/:id`) to check processing status.

### Refinements & Technical Debt

**Robust File Validation**:

- Replace simple extension checks (`.includes`) with `path.extname` for accuracy.
- Implement Magic Number validation to verify file types by binary header, not just extension.
- Add binary detection for `.txt` files to prevent disguised binary uploads.

**TypeScript Strict Mode**:

- Audit the codebase to enable strict mode compliance.

### Near-term Roadmap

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
- Use block-level functions for logic that should be strictly scoped to conditional blocks

---

_This project is under active development. Features and architecture evolve based on implementation discoveries and requirements refinement._
