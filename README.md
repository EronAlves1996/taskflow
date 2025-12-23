# TaskFlow API

## Concept

TaskFlow API is a scalable, asynchronous file processing service designed to handle text-based file operations through a modular pipeline architecture. The system accepts file uploads, processes them through configurable transformation chains, and provides status tracking for asynchronous operations. Built on Node.js's event-driven architecture, it efficiently manages I/O-bound operations without blocking the main thread.

## Current Status

**Version 0.5.1** - Abstract Base Classes & Runtime Safety  
Enhanced pipeline system with ES6 function features and structured logging:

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
- ✅ Error handling with configurable callbacks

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

### 🔄 **Phase 2: HTTP API & File Operations** - IN PROGRESS

- Express.js framework configuration
- Basic HTTP server with health check
- File upload endpoint with validation
- Secure temporary file storage
- Basic file type verification

### 📋 **Phase 3: Asynchronous Job Management** - PLANNED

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

### ES6 Function Features in Pipeline

The pipeline system leverages ES6 function capabilities for cleaner, more flexible configuration:

```typescript
// ES6 Rest Parameters for flexible processor chains
const pipeline = new Pipeline<string>(
  { enableLogging: true, stopOnError: false },
  new UppercaseProcessor(),
  new ReverseProcessor(),
  new WordCountProcessor()
);

// ES6 Default Parameters for configuration
const pipeline = new Pipeline<string>(
  { enableLogging: true }, // stopOnError defaults to false
  new UppercaseProcessor()
);

// Arrow functions for error callbacks
const pipeline = new Pipeline<string>(
  {
    enableLogging: true,
    onError: (error) => console.error(`Processing failed: ${error}`),
  },
  processors
);
```

### Abstract Base Classes & Runtime Safety

We utilize ES6 classes and the `new.target` metaproperty to enforce architectural rules at runtime. The `Processor` class is now an abstract base class that cannot be instantiated directly, ensuring all processors are concrete implementations.

```typescript
// src/processors/Processor.ts
export abstract class Processor<T = string> {
  constructor() {
    // Enforce abstract class pattern at runtime
    if (new.target === Processor) {
      throw new Error(
        "Invalid instantiation: cannot instantiate abstract class Processor directly"
      );
    }
  }

  abstract process(text: string): T;
}

// Concrete implementations extend the base class
export class UppercaseProcessor extends Processor<string> {
  process(text: string) {
    return text.toUpperCase();
  }
}
```

### Observability & Configuration

```typescript
import config from "./config"; // Environment-based configuration
import { getLogger } from "./o11y/logger";

// Structured logging with Winston
const logger = getLogger("PipelineService");
logger.info("Pipeline execution started", { processors: 3 });

// Environment configuration support
// .env file: LOG_LEVEL=debug
```

## Project Structure

```
taskflow-api/
├── src/
│   ├── config.ts              # Environment configuration
│   ├── o11y/                  # Observability utilities
│   │   └── logger.ts          # Winston logger setup
│   ├── processors/            # Processing modules
│   │   ├── __tests__/        # Test suites
│   │   ├── Pipeline.ts       # Enhanced pipeline with ES6 features
│   │   ├── Processor.ts      # Abstract base class for processors
│   │   ├── UppercaseProcessor.ts
│   │   ├── ReverseProcessor.ts
│   │   ├── RepeatProcessor.ts
│   │   ├── WordCountProcessor.ts
│   │   ├── UnicodeCharCountProcessor.ts
│   │   └── RegexProcessor.ts # ES6 regex processor
│   └── index.ts              # Application entry point
├── .env.example              # Environment variables template
├── package.json              # Dependencies and scripts
└── README.md                # Project documentation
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

# Configure environment (optional)
cp .env.example .env

# Run tests
npm test

# Start development server
npm run dev
```

## Development Principles

1.  **Progressive Enhancement**: Features built incrementally with working software at each phase
2.  **Type Safety**: TypeScript with generics and abstract classes for flexible processing
3.  **Runtime Safety**: Using ES6 metaproperties (e.g., `new.target`) to enforce architectural rules beyond type checking
4.  **Test-Driven Development**: Comprehensive test coverage from early stages
5.  **Modular Architecture**: Plug-in processors and extensible pipeline design using inheritance
6.  **Modern JavaScript**: Leveraging ES6+ features including rest parameters, default parameters, arrow functions, and metaproperties

## Next Steps

### Immediate Focus (Phase 2 - HTTP API & File Operations)

- Express.js framework setup
- HTTP server with health check endpoint
- File upload endpoint with validation
- Temporary file storage system
- File type verification

### Technical Debt & Improvements

**TypeScript Strict Mode**: Audit the codebase to enable strict mode compliance. This involves removing implicit `any` types and ensuring compile-time checks align with our runtime checks (like `new.target`).

**Architecture Considerations**:

- Runtime validation for processor type mismatches
- Type-safe pipeline builder pattern
- Monadic error handling approaches

### Near-term Roadmap

- File upload integration with pipeline system
- Advanced Unicode features (normalization, code point access)
- Docker containerization
- Performance benchmarking
- CI/CD pipeline setup

## Contributing

Contribution guidelines:

- Conventional commits format
- Test coverage for new features (minimum 80%)
- TypeScript strict mode compliance
- Unicode-aware text handling for text processors
- Modular, reusable component design
- Leverage ES6+ language features where appropriate
- Use arrow functions for callbacks and event handlers
- Prefer default parameters for optional configuration
- Utilize rest parameters for flexible API design
- Extend base classes (e.g., `Processor`) rather than re-implementing interfaces where applicable

---

_This project is under active development. Features and architecture evolve based on implementation discoveries and requirements refinement._
