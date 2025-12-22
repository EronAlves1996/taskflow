# TaskFlow API

## Concept

TaskFlow API is a scalable, asynchronous file processing service designed to handle text-based file operations through a modular pipeline architecture. The system accepts file uploads, processes them through configurable transformation chains, and provides status tracking for asynchronous operations. Built on Node.js's event-driven architecture, it efficiently manages I/O-bound operations without blocking the main thread.

## Current Status

**Version 0.4.0** - Regex Processing & ES6 Features  
Extended processor system with ES6 regular expression capabilities and enhanced text processing:

- ✅ Vitest testing framework configured
- ✅ Generic processor interface with type safety
- ✅ Configurable processing pipelines
- ✅ Text transformations (uppercase, reverse, repeat, word count)
- ✅ Unicode character count processor
- ✅ **NEW: ES6 Regex processor with sticky flag support**
- ✅ **NEW: Flag validation and regex duplication capabilities**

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
- ES6 regular expression processor with sticky flag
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
const regex = new RegexProcessor(/\d+/g);

// Chain processors in a pipeline
const pipeline = new Pipeline<string>(uppercase, regex);
const result = pipeline.run("hello123"); // Extracts numbers
```

### ES6 Regular Expression Features

The system now includes ES6 regex capabilities with proper flag validation and sticky flag support:

```typescript
const regexProc = new RegexProcessor(/\d+/, "y");
regexProc.process("123abc456"); // Returns ["123"] - sticky flag stops at first non-match
```

**ES6 Integration**: The implementation demonstrates modern JavaScript regex features including the `y` (sticky) flag, flag validation, and the native `RegExp` constructor's error handling for invalid flags.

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
│   │   ├── RepeatProcessor.ts
│   │   ├── WordCountProcessor.ts
│   │   ├── UnicodeCharCountProcessor.ts
│   │   └── RegexProcessor.ts  # NEW: ES6 regex processor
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
5. **Modern JavaScript**: Leveraging ES6+ features including regex enhancements and Unicode support

## Next Steps

### Immediate Focus (Phase 4)

- Job queue implementation with Redis or in-memory store
- Job status tracking endpoints
- Webhook support for processing completion

### Near-term Roadmap

- File upload integration with pipeline system
- Advanced Unicode features (normalization, code point access)
- Docker containerization
- Performance benchmarking
- CI/CD pipeline setup

**Future Processor Enhancements**:

- Zero-length match handling in RegexProcessor
- `flags` property getter for regex introspection
- Enhanced sticky flag demonstrations with varying `lastIndex`

## Contributing

Contribution guidelines:

- Conventional commits format
- Test coverage for new features (minimum 80%)
- TypeScript strict mode compliance
- Unicode-aware text handling for text processors
- Modular, reusable component design
- Leverage ES6+ language features where appropriate

---

_This project is under active development. Features and architecture evolve based on implementation discoveries and requirements refinement._
