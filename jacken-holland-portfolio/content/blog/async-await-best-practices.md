---
title: "Async/Await Best Practices and Common Pitfalls"
date: "2024-12-06"
excerpt: "Learn async/await best practices, error handling patterns, and common mistakes to avoid when writing asynchronous JavaScript code."
author: "Jacken Holland"
tags: ["JavaScript", "Async", "Best Practices"]
readTime: "10 min read"
---

Async/await transformed JavaScript from callback hell into clean, readable asynchronous code. But I still see developers making the same mistakes that lead to race conditions, poor error handling, and performance issues.

In this guide, I'll share the patterns I use to write robust asynchronous code, along with the pitfalls that cost me hours of debugging early in my career.

## Understanding Async/Await Fundamentals

Before diving into best practices, let's nail down the basics.

### What async/await Actually Does

An `async` function always returns a Promise. The `await` keyword pauses execution until the Promise resolves.

```javascript
// These are equivalent
async function fetchUser(id) {
  return { id, name: "John" };
}

function fetchUser(id) {
  return Promise.resolve({ id, name: "John" });
}

// Both return Promise<User>
```

### Await Only Works in Async Functions

```javascript
// ✗ SyntaxError
function getData() {
  const data = await fetch("/api/data");
  return data;
}

// ✓ Correct
async function getData() {
  const data = await fetch("/api/data");
  return data;
}
```

**Exception:** Top-level await works in ES modules:

```javascript
// In a .mjs file or type="module"
const data = await fetch("/api/data");
```

## Error Handling: Do It Right

Poor error handling is the #1 cause of production bugs in async code. Here's how to handle it properly.

### Always Use Try/Catch

```javascript
// ✗ Unhandled errors crash your app
async function fetchUser(id) {
  const response = await fetch(`/api/users/${id}`);
  return response.json();
}

// ✓ Handle errors gracefully
async function fetchUser(id) {
  try {
    const response = await fetch(`/api/users/${id}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  } catch (error) {
    console.error("Failed to fetch user:", error);
    throw error; // Re-throw or handle appropriately
  }
}
```

### Centralized Error Handling

For multiple operations, handle errors at the appropriate level:

```javascript
async function loadUserDashboard(userId) {
  try {
    const [user, posts, notifications] = await Promise.all([
      fetchUser(userId),
      fetchPosts(userId),
      fetchNotifications(userId),
    ]);

    return { user, posts, notifications };
  } catch (error) {
    // Handle all errors in one place
    logError(error);
    showErrorToUser("Failed to load dashboard");
    return null;
  }
}
```

### Custom Error Classes

Create specific error types for better error handling:

```javascript
class NetworkError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = "NetworkError";
    this.statusCode = statusCode;
  }
}

class ValidationError extends Error {
  constructor(message, fields) {
    super(message);
    this.name = "ValidationError";
    this.fields = fields;
  }
}

async function createUser(userData) {
  try {
    const response = await fetch("/api/users", {
      method: "POST",
      body: JSON.stringify(userData),
    });

    if (response.status === 400) {
      const errors = await response.json();
      throw new ValidationError("Validation failed", errors);
    }

    if (!response.ok) {
      throw new NetworkError("Request failed", response.status);
    }

    return response.json();
  } catch (error) {
    if (error instanceof ValidationError) {
      showValidationErrors(error.fields);
    } else if (error instanceof NetworkError) {
      showNetworkError(error.statusCode);
    } else {
      showGenericError();
    }
    throw error;
  }
}
```

## Performance: Parallel vs Sequential

The biggest performance mistake: running operations sequentially when they could run in parallel.

### Sequential Execution (Slow)

```javascript
// ✗ Slow - waits for each request sequentially
async function loadData() {
  const users = await fetchUsers();      // 200ms
  const posts = await fetchPosts();      // 200ms
  const comments = await fetchComments(); // 200ms

  return { users, posts, comments };
  // Total: 600ms
}
```

### Parallel Execution (Fast)

```javascript
// ✓ Fast - runs all requests in parallel
async function loadData() {
  const [users, posts, comments] = await Promise.all([
    fetchUsers(),      // 200ms
    fetchPosts(),      // 200ms
    fetchComments(),   // 200ms
  ]);

  return { users, posts, comments };
  // Total: 200ms
}
```

### When to Use What

**Use Promise.all()** when:
- Operations are independent
- You need all results
- One failure should stop everything

```javascript
const [user, settings, preferences] = await Promise.all([
  fetchUser(id),
  fetchSettings(id),
  fetchPreferences(id),
]);
```

**Use Promise.allSettled()** when:
- You want all results, even if some fail
- Partial success is acceptable

```javascript
const results = await Promise.allSettled([
  fetchUsers(),
  fetchPosts(),
  fetchComments(),
]);

results.forEach((result, index) => {
  if (result.status === "fulfilled") {
    console.log(`Result ${index}:`, result.value);
  } else {
    console.error(`Failed ${index}:`, result.reason);
  }
});
```

**Use Promise.race()** when:
- You only need the fastest result
- Implementing timeouts

```javascript
async function fetchWithTimeout(url, timeout = 5000) {
  return Promise.race([
    fetch(url),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Timeout")), timeout)
    ),
  ]);
}
```

**Use sequential** when:
- Later operations depend on earlier results
- You need to throttle requests

```javascript
async function processUsers(userIds) {
  const results = [];

  for (const id of userIds) {
    const user = await fetchUser(id);
    const enriched = await enrichUserData(user); // Depends on user
    results.push(enriched);
  }

  return results;
}
```

## Common Pitfalls and How to Avoid Them

### Pitfall 1: Forgetting to Await

```javascript
// ✗ Returns a Promise, not the value
async function getUser(id) {
  const user = fetchUser(id); // Missing await!
  return user.name; // TypeError: Cannot read property 'name' of Promise
}

// ✓ Correct
async function getUser(id) {
  const user = await fetchUser(id);
  return user.name;
}
```

**Pro tip:** Enable ESLint rule `no-floating-promises` to catch this.

### Pitfall 2: Using Async Functions in Array Methods

```javascript
// ✗ Doesn't work as expected
async function processUsers(users) {
  users.forEach(async (user) => {
    await updateUser(user); // forEach doesn't wait for promises
  });
  console.log("Done!"); // Logs before updates complete
}

// ✓ Use for...of instead
async function processUsers(users) {
  for (const user of users) {
    await updateUser(user);
  }
  console.log("Done!"); // Logs after all updates
}

// ✓ Or Promise.all for parallel execution
async function processUsers(users) {
  await Promise.all(users.map(user => updateUser(user)));
  console.log("Done!");
}
```

### Pitfall 3: Not Handling Promise Rejections

```javascript
// ✗ Unhandled promise rejection
async function loadData() {
  const data = await fetchData(); // If this fails, app crashes
  return data;
}

// ✓ Handle rejections
async function loadData() {
  try {
    const data = await fetchData();
    return data;
  } catch (error) {
    console.error("Load failed:", error);
    return null; // Or throw, depending on your error strategy
  }
}
```

### Pitfall 4: Creating Functions Inside Loops

```javascript
// ✗ Creates new async function for each iteration
users.map(async (user) => {
  return await processUser(user);
});

// ✓ Define function once, reference it
async function processUserAsync(user) {
  return await processUser(user);
}

Promise.all(users.map(processUserAsync));
```

### Pitfall 5: Mixing Promises and Async/Await

Pick one style and stick with it:

```javascript
// ✗ Confusing mix
async function getData() {
  return fetch("/api/data")
    .then(response => response.json())
    .then(data => {
      return processData(data);
    });
}

// ✓ Consistent async/await
async function getData() {
  const response = await fetch("/api/data");
  const data = await response.json();
  return processData(data);
}
```

## Advanced Patterns

### Retry Logic

```javascript
async function retry(fn, maxAttempts = 3, delay = 1000) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === maxAttempts) {
        throw error;
      }

      console.log(`Attempt ${attempt} failed, retrying...`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}

// Usage
const data = await retry(() => fetchData(), 3, 2000);
```

### Exponential Backoff

```javascript
async function retryWithBackoff(fn, maxAttempts = 5) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === maxAttempts) {
        throw error;
      }

      const delay = Math.min(1000 * Math.pow(2, attempt), 10000);
      console.log(`Retrying in ${delay}ms...`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}
```

### Concurrent Request Limiting

```javascript
async function batchProcess(items, batchSize = 5) {
  const results = [];

  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);
    const batchResults = await Promise.all(
      batch.map(item => processItem(item))
    );
    results.push(...batchResults);
  }

  return results;
}

// Process 100 items in batches of 5
const results = await batchProcess(items, 5);
```

### Cache with Async Functions

```javascript
class AsyncCache {
  constructor() {
    this.cache = new Map();
  }

  async get(key, fetcher) {
    if (this.cache.has(key)) {
      return this.cache.get(key);
    }

    const value = await fetcher();
    this.cache.set(key, value);
    return value;
  }

  clear() {
    this.cache.clear();
  }
}

// Usage
const cache = new AsyncCache();
const user = await cache.get(`user:${id}`, () => fetchUser(id));
```

### Debounced Async Function

```javascript
function debounceAsync(fn, delay) {
  let timeoutId;
  let latestResolve;
  let latestReject;

  return function (...args) {
    return new Promise((resolve, reject) => {
      clearTimeout(timeoutId);
      latestResolve = resolve;
      latestReject = reject;

      timeoutId = setTimeout(async () => {
        try {
          const result = await fn.apply(this, args);
          latestResolve(result);
        } catch (error) {
          latestReject(error);
        }
      }, delay);
    });
  };
}

// Usage
const debouncedSearch = debounceAsync(searchAPI, 300);
const results = await debouncedSearch(query);
```

## Testing Async Code

### Using async/await in Tests

```javascript
// Jest/Vitest
test("fetches user data", async () => {
  const user = await fetchUser(1);
  expect(user.name).toBe("John");
});

// Testing errors
test("handles fetch errors", async () => {
  await expect(fetchUser(999)).rejects.toThrow("User not found");
});
```

### Mocking Async Functions

```javascript
// Mock implementation
jest.mock("./api", () => ({
  fetchUser: jest.fn(() =>
    Promise.resolve({ id: 1, name: "John" })
  ),
}));

test("processes user data", async () => {
  const result = await processUser(1);
  expect(result.name).toBe("JOHN");
  expect(fetchUser).toHaveBeenCalledWith(1);
});
```

## Checklist for Production Async Code

Use this checklist before deploying async code:

- [ ] All async functions have error handling
- [ ] Independent operations run in parallel
- [ ] No floating promises (all promises are awaited or handled)
- [ ] ESLint rules enabled: `no-floating-promises`, `require-await`
- [ ] Timeouts implemented for external requests
- [ ] Retry logic for flaky operations
- [ ] Rate limiting for high-volume requests
- [ ] Tests cover success and error paths
- [ ] Proper cleanup in finally blocks
- [ ] No async functions in forEach/map without Promise.all

## Conclusion

Async/await makes asynchronous code readable, but it's easy to shoot yourself in the foot. The key lessons:

1. Always handle errors with try/catch
2. Run independent operations in parallel with Promise.all()
3. Use for...of instead of forEach for sequential async operations
4. Implement retry logic and timeouts for production
5. Test both success and failure paths

Master these patterns and you'll write async code that's fast, reliable, and maintainable. What async patterns do you use in your projects?