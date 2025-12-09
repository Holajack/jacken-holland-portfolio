---
title: "Advanced TypeScript Patterns Every Developer Should Know"
date: "2024-12-06"
excerpt: "Master advanced TypeScript patterns including conditional types, mapped types, and template literals to write more robust and maintainable code."
author: "Jacken Holland"
tags: ["TypeScript", "JavaScript", "Software Engineering"]
readTime: "12 min read"
---

TypeScript has evolved from a simple type checker to a sophisticated type system that rivals many statically-typed languages. While basic type annotations are straightforward, mastering advanced patterns can dramatically improve your code's type safety and developer experience.

In this guide, I'll walk you through advanced TypeScript patterns that have transformed how I write production code. These aren't academic exercises—they're battle-tested techniques I use daily.

## Conditional Types: Type-Level Logic

Conditional types allow you to create types that change based on conditions. Think of them as ternary operators for your type system.

### Basic Conditional Types

```typescript
type IsString<T> = T extends string ? true : false;

type A = IsString<string>; // true
type B = IsString<number>; // false
```

This pattern becomes powerful when combined with generic constraints:

```typescript
type NonNullable<T> = T extends null | undefined ? never : T;

type Result = NonNullable<string | null>; // string
```

### Practical Example: API Response Handler

Here's how I use conditional types to create type-safe API handlers:

```typescript
type ApiResponse<T> = T extends { error: infer E }
  ? { success: false; error: E }
  : { success: true; data: T };

async function fetchUser(id: string): Promise<ApiResponse<User>> {
  try {
    const user = await api.get(`/users/${id}`);
    return { success: true, data: user };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Type-safe usage
const result = await fetchUser("123");
if (result.success) {
  console.log(result.data.name); // TypeScript knows data exists
} else {
  console.error(result.error); // TypeScript knows error exists
}
```

## Mapped Types: Transform Your Types

Mapped types let you transform existing types by iterating over their properties. They're incredibly useful for creating utility types.

### Creating Utility Types

```typescript
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

type Partial<T> = {
  [P in keyof T]?: T[P];
};

type Required<T> = {
  [P in keyof T]-?: T[P]; // -? removes optionality
};
```

### Real-World Example: Form State Management

I use mapped types extensively for form handling:

```typescript
interface User {
  name: string;
  email: string;
  age: number;
}

// Create a form state type with validation errors
type FormState<T> = {
  [K in keyof T]: {
    value: T[K];
    error?: string;
    touched: boolean;
  };
};

type UserFormState = FormState<User>;
// Result:
// {
//   name: { value: string; error?: string; touched: boolean };
//   email: { value: string; error?: string; touched: boolean };
//   age: { value: number; error?: string; touched: boolean };
// }

// Generic form hook
function useForm<T>(initialValues: T): FormState<T> {
  const [formState, setFormState] = useState<FormState<T>>(
    Object.keys(initialValues).reduce((acc, key) => {
      acc[key as keyof T] = {
        value: initialValues[key],
        touched: false,
      };
      return acc;
    }, {} as FormState<T>)
  );

  return formState;
}
```

## Template Literal Types: String Manipulation at Type Level

Template literal types allow you to manipulate string literal types, opening up possibilities for creating expressive APIs.

### Route Type Safety

```typescript
type HTTPMethod = "GET" | "POST" | "PUT" | "DELETE";
type Route = "/users" | "/posts" | "/comments";

type Endpoint = `${HTTPMethod} ${Route}`;
// Result: "GET /users" | "GET /posts" | "POST /users" | ...

// Type-safe API client
class ApiClient {
  request<T>(endpoint: Endpoint): Promise<T> {
    const [method, route] = endpoint.split(" ");
    return fetch(route, { method }).then(r => r.json());
  }
}

const client = new ApiClient();
client.request<User[]>("GET /users"); // ✓ Valid
client.request<User[]>("GET /invalid"); // ✗ Type error
```

### CSS-in-JS Type Safety

```typescript
type CSSProperty = "margin" | "padding" | "border";
type Side = "top" | "right" | "bottom" | "left";
type CSSPropertyWithSide = `${CSSProperty}-${Side}`;

type StyleObject = {
  [K in CSSPropertyWithSide]?: string | number;
};

const styles: StyleObject = {
  "margin-top": "10px",
  "padding-left": 20,
  // "margin-invalid": "10px" // ✗ Type error
};
```

## Discriminated Unions: Type-Safe State Machines

Discriminated unions (also called tagged unions) are one of TypeScript's most powerful features for modeling complex state.

### Action Creators with Type Safety

```typescript
type Action =
  | { type: "FETCH_REQUEST" }
  | { type: "FETCH_SUCCESS"; payload: User[] }
  | { type: "FETCH_ERROR"; error: string }
  | { type: "UPDATE_USER"; id: string; updates: Partial<User> };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "FETCH_REQUEST":
      return { ...state, loading: true };

    case "FETCH_SUCCESS":
      // TypeScript knows action.payload exists
      return { ...state, loading: false, users: action.payload };

    case "FETCH_ERROR":
      // TypeScript knows action.error exists
      return { ...state, loading: false, error: action.error };

    case "UPDATE_USER":
      // TypeScript knows action.id and action.updates exist
      return {
        ...state,
        users: state.users.map(u =>
          u.id === action.id ? { ...u, ...action.updates } : u
        ),
      };

    default:
      // Exhaustiveness checking
      const _exhaustive: never = action;
      return state;
  }
}
```

## Infer Keyword: Extract Types from Complex Structures

The `infer` keyword lets you extract and name types within conditional types. It's like pattern matching for types.

### Extract Function Return Types

```typescript
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

async function fetchUsers() {
  return [{ id: 1, name: "John" }];
}

type Users = ReturnType<typeof fetchUsers>; // Promise<User[]>
type UnwrappedUsers = Awaited<Users>; // User[]
```

### Extract Promise Values

```typescript
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

type A = UnwrapPromise<Promise<string>>; // string
type B = UnwrapPromise<number>; // number
```

### Practical Example: Event Handler Types

```typescript
type EventHandler<T> = T extends { on: (event: infer E, handler: infer H) => any }
  ? { event: E; handler: H }
  : never;

class EventEmitter {
  on(event: "data", handler: (data: Buffer) => void): void;
  on(event: "error", handler: (error: Error) => void): void;
  on(event: string, handler: Function): void {}
}

type EmitterEvents = EventHandler<EventEmitter>;
```

## Type Guards and Assertion Functions

Type guards narrow types at runtime, while assertion functions assert type predicates.

### Custom Type Guards

```typescript
interface Dog {
  bark(): void;
}

interface Cat {
  meow(): void;
}

type Animal = Dog | Cat;

// Type guard
function isDog(animal: Animal): animal is Dog {
  return (animal as Dog).bark !== undefined;
}

function handleAnimal(animal: Animal) {
  if (isDog(animal)) {
    animal.bark(); // TypeScript knows it's a Dog
  } else {
    animal.meow(); // TypeScript knows it's a Cat
  }
}
```

### Assertion Functions

```typescript
function assertIsString(value: unknown): asserts value is string {
  if (typeof value !== "string") {
    throw new Error("Value must be a string");
  }
}

function processValue(value: unknown) {
  assertIsString(value);
  // TypeScript now knows value is a string
  return value.toUpperCase();
}
```

## Recursive Types: Handle Nested Structures

TypeScript 4.1+ supports recursive types, perfect for deeply nested data structures.

### Deep Partial

```typescript
type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

interface Config {
  database: {
    host: string;
    port: number;
    credentials: {
      username: string;
      password: string;
    };
  };
}

const partialConfig: DeepPartial<Config> = {
  database: {
    credentials: {
      username: "admin",
      // password is optional
    },
  },
};
```

### JSON Type

```typescript
type JSONValue =
  | string
  | number
  | boolean
  | null
  | JSONValue[]
  | { [key: string]: JSONValue };

function parseJSON(json: string): JSONValue {
  return JSON.parse(json);
}
```

## Common Pitfalls and How to Avoid Them

### 1. Over-Engineering Types

Don't create complex types when simple ones suffice. Start simple and add complexity only when needed.

```typescript
// ✗ Over-engineered
type ComplexUser<T extends { id: string | number }> = T & {
  metadata: Record<string, unknown>;
};

// ✓ Simple and clear
interface User {
  id: string;
  name: string;
}
```

### 2. Ignoring Type Inference

TypeScript's type inference is powerful. Don't annotate everything:

```typescript
// ✗ Redundant
const users: User[] = getUsers();

// ✓ Let TypeScript infer
const users = getUsers();
```

### 3. Using `any` as an Escape Hatch

Instead of `any`, use `unknown` and narrow with type guards:

```typescript
// ✗ Unsafe
function processData(data: any) {
  return data.toUpperCase();
}

// ✓ Safe
function processData(data: unknown) {
  if (typeof data === "string") {
    return data.toUpperCase();
  }
  throw new Error("Data must be a string");
}
```

## Conclusion

Advanced TypeScript patterns aren't just about showing off—they're practical tools that catch bugs at compile time and improve developer experience. Start with discriminated unions and type guards, then gradually incorporate conditional types and mapped types as needed.

The key is balance. Use these patterns to make your code more type-safe and maintainable, not to impress colleagues with type gymnastics. Your future self (and your team) will thank you.

Which pattern will you implement first in your codebase? I'd love to hear about your experiences with advanced TypeScript patterns.