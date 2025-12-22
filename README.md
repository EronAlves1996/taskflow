# TaskFlow API

## Concept

TaskFlow API is a scalable, asynchronous file processing service designed to handle text-based file operations through a modular pipeline architecture. The system accepts file uploads, processes them through configurable transformation chains, and provides status tracking for asynchronous operations. Built on Node.js's event-driven architecture, it efficiently manages I/O-bound operations without blocking the main thread.

## Current Status

**Version 0.3.0** - Testing Framework & Unicode Support  
Test infrastructure with Vitest is established, and the processor system now includes Unicode-aware text processing:

- ✅ Vitest testing framework configured
- ✅ Generic processor interface with type safety
- ✅ Configurable processing pipelines
- ✅ Text transformations (uppercase, reverse, word count)
- ✅ Unicode character count processor

## Development Progress

### ✅ **Phase 1: Foundation Setup** - COMPLETED

- Node.js project with TypeScript
- Express.js framework configured
- Basic HTTP server with health check

### ✅ **Phase 2: Core File Operations** - COMPLETED

- File upload endpoint with validation
- Secure temporary file storage
- Basic file type verification

### ✅ **Phase 3: Processing Pipeline Framework** - COMPLETED

- Modular processor interface with TypeScript generics
- Basic text transformation functions
- Pipeline composition system
- Unicode-aware text processing
- Comprehensive test coverage

### 🔄 **Phase 4: Asynchronous Job Management** - IN PROGRESS

- Job queue system for background processing
- Job status tracking endpoints
- Webhook/callback support for job completion
- Result storage and retrieval

### 📋 **Phase 5: Advanced Features** - PLANNED

- Support for multiple file formats
- Streaming processing for large files
- Authentication and rate limiting
- Monitoring and metrics collection

## Recent Implementation Highlights

### Testing Infrastructure

```bash
# Run tests
npm test

# Watch mode for development
npm run test:watch
```

### Pipeline Architecture

```typescript
// Create modular processors
const uppercase = new UppercaseProcessor();
const reverse = new ReverseProcessor();

// Chain processors in a pipeline
const pipeline = new Pipeline<string>(uppercase, reverse);
const result = pipeline.run("hello"); // Returns "OLLEH"
```

### Unicode Support

The system now includes Unicode-aware text processing through `Array.from()` for proper code point iteration, handling emojis and characters outside the Basic Multilingual Plane:

```typescript
const counter = new UnicodeCharCountProcessor();
counter.process("😀🌍👋"); // Returns 3 (not 6 as with string.length)
```

Future enhancements will explore ES6 Unicode APIs including `codePointAt()`, `normalize()`, and regular expression `u` flag for advanced text processing scenarios.

## Project Structure

```
taskflow-api/
├── src/
│   ├── processors/           # Processing modules
│   │   ├── __tests__/       # Test suites
│   │   ├── Pipeline.ts      # Pipeline composition system
│   │   ├── Processor.ts     # Generic processor interface
│   │   ├── UppercaseProcessor.ts
│   │   ├── ReverseProcessor.ts
│   │   ├── WordCountProcessor.ts
│   │   └── UnicodeCharCountProcessor.ts
│   └── index.ts            # Application entry point
├── package.json            # Dependencies and scripts
└── README.md              # Project documentation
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

# Run tests
npm test

# Start development server
npm run dev
```

## Development Principles

1. **Progressive Enhancement**: Features built incrementally with working software at each phase
2. **Type Safety**: Full TypeScript support with generics for flexible processing
3. **Test-Driven Development**: Comprehensive test coverage from early stages
4. **Modular Architecture**: Plug-in processors and extensible pipeline design
5. **Unicode Awareness**: Proper handling of modern text encoding standards

## Next Steps

### Immediate Focus (Phase 4)

- Job queue implementation with Redis or in-memory store
- Job status tracking endpoints
- Webhook support for processing completion
- Expand Unicode processor test coverage with edge cases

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

---

_This project is under active development. Features and architecture evolve based on implementation discoveries and requirements refinement._
