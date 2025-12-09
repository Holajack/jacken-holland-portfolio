---
title: "TypeScript Best Practices for Large Codebases"
date: "2024-12-07"
excerpt: "Scale TypeScript applications with confidence using strict configuration, advanced types, module architecture, and proven patterns for enterprise codebases."
author: "Jacken Holland"
tags: ["TypeScript", "Software Engineering", "Best Practices", "Code Quality"]
readTime: "8 min read"
---

After working with TypeScript in codebases ranging from 50,000 to 500,000 lines of code, I've learned that the features that make small projects maintainable aren't always the same ones that help large teams move fast. Let me share the patterns and practices that actually scale.

## Start with Strict Mode (Or Don't Start at All)

The single most important decision you'll make is enabling strict mode from day one. I've migrated three large codebases to strict mode after the fact—it's painful, expensive, and often incomplete.

### The Strict Configuration That Matters

```json
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noPropertyAccessFromIndexSignature": true,
    "exactOptionalPropertyTypes": true,
    "allowUnusedLabels": false
  }
}
```

These settings catch entire categories of bugs at compile time. `noUncheckedIndexedAccess` alone would have prevented a production incident where we assumed array indices existed without checking.

### When to Relax Strict Mode (Rarely)

The only time I disable strict checks is for gradual migrations. Use project references to create strict zones:

```json
// tsconfig.base.json
{
  "compilerOptions": {
    "strict": false
  }
}

// packages/new-feature/tsconfig.json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "strict": true // New code is strict
  }
}
```

This lets you enforce strict mode for new code while gradually migrating legacy modules.

## Type Design: Precision Over Convenience

In small codebases, you can get away with loose types. In large ones, imprecise types become documentation that lies.

### Branded Types for Domain Primitives

Strings and numbers are too generic for business domains. Use branded types to prevent mixing incompatible values:

```typescript
// Don't: Everything is just a string
function transferMoney(fromAccount: string, toAccount: string, amount: number) {
  // Easy to accidentally swap fromAccount and toAccount
}

// Do: Brand your domain types
type AccountId = string & { readonly __brand: 'AccountId' };
type UserId = string & { readonly __brand: 'UserId' };
type Currency = number & { readonly __brand: 'Currency' };

function createAccountId(id: string): AccountId {
  return id as AccountId;
}

function createUserId(id: string): UserId {
  return id as UserId;
}

function transferMoney(
  fromAccount: AccountId,
  toAccount: AccountId,
  amount: Currency
) {
  // TypeScript prevents passing UserId where AccountId is expected
}

// Usage
const accountId = createAccountId('acc_123');
const userId = createUserId('usr_456');

transferMoney(accountId, userId, 100); // Compile error!
```

This caught dozens of bugs in our payment system where user IDs and account IDs were being confused—both were strings, but they represented different domain concepts.

### Discriminated Unions for State Machines

Model state explicitly using discriminated unions. This eliminates entire classes of invalid state:

```typescript
// Don't: Multiple optional fields create invalid states
interface Request {
  status: 'idle' | 'loading' | 'success' | 'error';
  data?: UserData;
  error?: Error;
}

// This allows invalid states like:
// { status: 'success', error: Error } or { status: 'error', data: UserData }

// Do: Use discriminated unions
type Request =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: UserData }
  | { status: 'error'; error: Error };

function handleRequest(request: Request) {
  switch (request.status) {
    case 'idle':
      return <div>Click to load</div>;
    case 'loading':
      return <div>Loading...</div>;
    case 'success':
      // TypeScript knows request.data exists
      return <div>{request.data.name}</div>;
    case 'error':
      // TypeScript knows request.error exists
      return <div>Error: {request.error.message}</div>;
  }
}
```

The compiler enforces that each status has exactly the right data. No more defensive checks for properties that might not exist.

### Template Literal Types for API Routes

Type-safe routing prevents typos in API calls:

```typescript
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';
type ApiVersion = 'v1' | 'v2';
type Resource = 'users' | 'posts' | 'comments';

type ApiRoute = `/${ApiVersion}/${Resource}` | `/${ApiVersion}/${Resource}/${string}`;

async function apiCall<T>(route: ApiRoute, method: HttpMethod): Promise<T> {
  return fetch(`https://api.example.com${route}`, { method }).then(r => r.json());
}

// Valid calls
await apiCall('/v1/users', 'GET');
await apiCall('/v2/posts/123', 'PUT');

// Compile errors
await apiCall('/v3/users', 'GET'); // v3 doesn't exist
await apiCall('/v1/invalid', 'GET'); // invalid resource
```

This eliminated an entire category of 404 errors from typos in API endpoints.

## Module Architecture: Boundaries That Scale

As codebases grow, clear module boundaries become critical. Poor architecture leads to circular dependencies, long compile times, and fear of refactoring.

### The Dependency Rule

Inner modules should never import from outer modules. Enforce this with barrel exports:

```typescript
// modules/core/types.ts
export interface User {
  id: string;
  email: string;
}

// modules/core/index.ts (barrel file)
export * from './types';
export * from './utils';
// DON'T export internal implementation details

// modules/features/user-profile/index.ts
import { User } from '@/core'; // Import from barrel only

// ❌ NOT: import { User } from '@/core/types'; // Don't import from internals
```

This creates clear public APIs and lets you refactor internals without breaking consumers.

### Project References for Multi-Package Repos

For truly large codebases, use TypeScript project references to split compilation:

```json
// packages/ui-components/tsconfig.json
{
  "compilerOptions": {
    "composite": true,
    "outDir": "./dist"
  }
}

// packages/business-logic/tsconfig.json
{
  "compilerOptions": {
    "composite": true
  },
  "references": [
    { "path": "../ui-components" }
  ]
}

// tsconfig.json (root)
{
  "references": [
    { "path": "./packages/ui-components" },
    { "path": "./packages/business-logic" }
  ]
}
```

Build times improve dramatically—TypeScript can cache compiled outputs and only rebuild changed packages. Our monorepo build time dropped from 180 seconds to 45 seconds.

## Advanced Type Patterns for Common Problems

These patterns solve problems that show up repeatedly in large codebases.

### Type-Safe Event Emitters

Event emitters are notorious for runtime errors from typos and wrong payloads:

```typescript
// Define event map with payloads
interface EventMap {
  'user:login': { userId: string; timestamp: number };
  'user:logout': { userId: string };
  'order:created': { orderId: string; total: number };
}

class TypedEventEmitter<T extends Record<string, any>> {
  private listeners = new Map<keyof T, Set<Function>>();

  on<K extends keyof T>(event: K, callback: (payload: T[K]) => void) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);
  }

  emit<K extends keyof T>(event: K, payload: T[K]) {
    this.listeners.get(event)?.forEach(callback => callback(payload));
  }
}

const emitter = new TypedEventEmitter<EventMap>();

// Type-safe usage
emitter.on('user:login', (data) => {
  console.log(data.userId); // TypeScript knows the structure
});

emitter.emit('user:login', {
  userId: '123',
  timestamp: Date.now()
});

// Compile errors
emitter.emit('user:login', { userId: '123' }); // Missing timestamp
emitter.emit('invalid:event', {}); // Event doesn't exist
```

### Builder Pattern with Type Accumulation

Build complex objects with compile-time validation that each required field is set:

```typescript
interface User {
  id: string;
  email: string;
  name: string;
  age: number;
}

class UserBuilder<T extends Partial<User> = {}> {
  constructor(private data: T = {} as T) {}

  withId(id: string): UserBuilder<T & { id: string }> {
    return new UserBuilder({ ...this.data, id });
  }

  withEmail(email: string): UserBuilder<T & { email: string }> {
    return new UserBuilder({ ...this.data, email });
  }

  withName(name: string): UserBuilder<T & { name: string }> {
    return new UserBuilder({ ...this.data, name });
  }

  withAge(age: number): UserBuilder<T & { age: number }> {
    return new UserBuilder({ ...this.data, age });
  }

  build(this: UserBuilder<User>): User {
    return this.data;
  }
}

// Usage
const user = new UserBuilder()
  .withId('123')
  .withEmail('test@example.com')
  .withName('John')
  .withAge(30)
  .build(); // ✅ All required fields set

const incomplete = new UserBuilder()
  .withId('123')
  .withEmail('test@example.com')
  .build(); // ❌ Compile error - missing name and age
```

The type system tracks which fields have been set and only allows `build()` when all required fields are present.

## Testing Types with Type Assertions

Large codebases need tests for types themselves, not just runtime behavior:

```typescript
// Type test utilities
type Expect<T extends true> = T;
type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends
  (<T>() => T extends Y ? 1 : 2) ? true : false;

// Test your types
type TestCases = [
  Expect<Equal<ReturnType<typeof createUser>, User>>,
  Expect<Equal<Parameters<typeof transferMoney>[0], AccountId>>,
  Expect<Equal<ApiRoute, `/${ApiVersion}/${Resource}` | `/${ApiVersion}/${Resource}/${string}`>>
];

// These "tests" run at compile time
// If they fail, you get a compile error
```

This prevents breaking changes to type APIs. When refactoring, failed type tests tell you exactly what broke.

## Error Handling at Scale

Proper error handling is even more critical in large codebases with multiple teams.

### Result Types Over Exceptions

Exceptions hide failure cases from the type system. Use Result types instead:

```typescript
type Result<T, E = Error> =
  | { success: true; value: T }
  | { success: false; error: E };

async function fetchUser(id: string): Promise<Result<User>> {
  try {
    const response = await fetch(`/api/users/${id}`);
    if (!response.ok) {
      return {
        success: false,
        error: new Error(`HTTP ${response.status}`)
      };
    }
    const user = await response.json();
    return { success: true, value: user };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error : new Error('Unknown error')
    };
  }
}

// Usage forces error handling
const result = await fetchUser('123');
if (result.success) {
  console.log(result.value.name); // TypeScript knows value exists
} else {
  console.error(result.error.message); // TypeScript knows error exists
}
```

The type system forces callers to handle both success and failure cases. No more forgotten try/catch blocks.

## Performance: Keeping Compilation Fast

Large TypeScript projects can have slow compile times. Here's how to keep them reasonable.

### Avoid Type Computation Heavy Operations

Complex mapped types and conditional types can slow down the compiler:

```typescript
// Slow: Deep recursive type computation
type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// Faster: Limit recursion depth or use simpler types
type ShallowPartial<T> = {
  [P in keyof T]?: T[P];
};

// Use DeepPartial sparingly, ShallowPartial for most cases
```

### Enable Incremental Compilation

```json
{
  "compilerOptions": {
    "incremental": true,
    "tsBuildInfoFile": "./.tsbuildinfo"
  }
}
```

This caches compilation results. Rebuilds become 3-5x faster.

### Skip Lib Check for External Dependencies

```json
{
  "compilerOptions": {
    "skipLibCheck": true
  }
}
```

Don't type-check node_modules. It saves significant time and you're not responsible for fixing type errors in dependencies.

## Documentation Through Types

In large teams, types are documentation. Make them expressive:

```typescript
// Bad: Unclear what the number represents
function wait(time: number): Promise<void>;

// Good: Use branded types or comments
type Milliseconds = number & { readonly __brand: 'Milliseconds' };

/**
 * Waits for the specified duration
 * @param time - Duration in milliseconds
 */
function wait(time: Milliseconds): Promise<void>;

// Even better: Use an object parameter for clarity
function wait(options: { durationMs: number }): Promise<void>;
```

Future you (and your teammates) will appreciate the clarity.

## The Long Game

TypeScript in large codebases is about setting up systems that keep working as complexity grows. Strict mode, branded types, discriminated unions, and clear module boundaries aren't just best practices—they're the foundation that lets hundreds of developers collaborate without chaos.

Start strict, model your domain precisely, enforce boundaries, and let the type system do the heavy lifting. The upfront investment pays dividends every time someone refactors with confidence or the compiler catches a bug before it reaches production.

These patterns have saved our team countless hours of debugging and made our codebase more maintainable even as it doubled in size. That's the real power of TypeScript at scale.
