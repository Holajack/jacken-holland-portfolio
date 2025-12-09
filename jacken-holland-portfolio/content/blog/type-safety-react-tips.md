---
title: "Type Safety in React: Tips and Tricks"
date: "2024-12-06"
excerpt: "Practical TypeScript patterns for React development. Learn how to type props, hooks, events, and context with confidence."
author: "Jacken Holland"
tags: ["TypeScript", "React", "Web Development"]
readTime: "11 min read"
---

React and TypeScript are a powerful combination, but I see developers struggling with the same typing challenges over and over. Generic props, event handlers, context—these can be frustrating if you don't know the patterns.

In this guide, I'll show you the TypeScript patterns I use daily in React apps. These aren't theoretical exercises—they're battle-tested solutions that catch real bugs before they reach production.

## Component Props: The Foundation

### Basic Function Component Types

The simplest way to type a function component:

```typescript
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

function Button({ label, onClick, disabled = false }: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
}
```

**Pro tip:** Use `interface` for props (better error messages) and `type` for unions/intersections.

### React.FC vs Function Declaration

There's debate about using `React.FC`. Here's my take:

```typescript
// ✗ React.FC has downsides (implicit children, verbose)
const Button: React.FC<ButtonProps> = ({ label, onClick }) => {
  return <button onClick={onClick}>{label}</button>;
};

// ✓ I prefer explicit typing
function Button({ label, onClick }: ButtonProps) {
  return <button onClick={onClick}>{label}</button>;
}
```

**Why I avoid React.FC:**
- Implicitly includes `children` (confusing when you don't want them)
- More verbose
- Doesn't support generics well

### Children Props

When you need children, type them explicitly:

```typescript
interface CardProps {
  title: string;
  children: React.ReactNode;
}

function Card({ title, children }: CardProps) {
  return (
    <div>
      <h2>{title}</h2>
      {children}
    </div>
  );
}
```

**Different children types:**

```typescript
// Any renderable content
children: React.ReactNode;

// Only React elements (not strings, numbers)
children: React.ReactElement;

// Only a single element
children: React.ReactElement;

// Function as children
children: (data: User) => React.ReactNode;

// Specific component type
children: React.ReactElement<ButtonProps>;
```

### Extending HTML Element Props

Don't redefine standard HTML attributes—extend them:

```typescript
// ✗ Tedious and incomplete
interface ButtonProps {
  onClick: () => void;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  // ... 50 more props
}

// ✓ Extend native props
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant: "primary" | "secondary";
  loading?: boolean;
}

function Button({ variant, loading, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={`btn btn-${variant} ${props.className || ""}`}
      disabled={loading || props.disabled}
    >
      {loading ? "Loading..." : props.children}
    </button>
  );
}

// Usage - all standard button props work!
<Button
  variant="primary"
  loading={false}
  onClick={() => {}}
  aria-label="Submit form"
  data-testid="submit-btn"
/>
```

**Common HTML prop types:**
- `React.HTMLAttributes<T>` - All HTML elements
- `React.ButtonHTMLAttributes<HTMLButtonElement>` - Button elements
- `React.InputHTMLAttributes<HTMLInputElement>` - Input elements
- `React.FormHTMLAttributes<HTMLFormElement>` - Form elements

## Event Handlers: Type Them Right

### Event Handler Types

Stop using `any` for events:

```typescript
// ✗ Loses type safety
function handleClick(e: any) {
  console.log(e.target.value);
}

// ✓ Proper typing
function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
  console.log(e.currentTarget); // HTMLButtonElement
}

function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
  console.log(e.target.value); // string
}

function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  // Handle form submission
}

function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
  if (e.key === "Enter") {
    // Handle enter key
  }
}
```

### Common Event Types

Here's my reference for React event types:

```typescript
// Mouse events
React.MouseEvent<HTMLDivElement>
React.MouseEvent<HTMLButtonElement>

// Keyboard events
React.KeyboardEvent<HTMLInputElement>

// Form events
React.FormEvent<HTMLFormElement>
React.ChangeEvent<HTMLInputElement>
React.ChangeEvent<HTMLSelectElement>
React.ChangeEvent<HTMLTextAreaElement>

// Focus events
React.FocusEvent<HTMLInputElement>

// Generic event handlers (when element type doesn't matter)
React.MouseEventHandler
React.ChangeEventHandler
React.FormEventHandler
```

### Inline vs Extracted Handlers

TypeScript infers types for inline handlers:

```typescript
// Inline - type is inferred
<button onClick={(e) => {
  // e is React.MouseEvent<HTMLButtonElement>
  console.log(e.currentTarget);
}}>
  Click me
</button>

// Extracted - need explicit type
const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  console.log(e.currentTarget);
};

<button onClick={handleClick}>Click me</button>
```

## Hooks: Type-Safe State Management

### useState with Inference

TypeScript usually infers `useState` types:

```typescript
// Inferred as number
const [count, setCount] = useState(0);

// Inferred as string
const [name, setName] = useState("");
```

### useState with Union Types

When you need union types or nullable state:

```typescript
// ✗ TypeScript infers null and can't assign User later
const [user, setUser] = useState(null);

// ✓ Explicit union type
const [user, setUser] = useState<User | null>(null);

// Now this works
setUser({ id: 1, name: "John" });

// Status example
type Status = "idle" | "loading" | "success" | "error";
const [status, setStatus] = useState<Status>("idle");
```

### useRef for DOM Elements

Type refs based on what they'll reference:

```typescript
// DOM element ref
const inputRef = useRef<HTMLInputElement>(null);

useEffect(() => {
  inputRef.current?.focus(); // Optional chaining needed
}, []);

return <input ref={inputRef} />;

// Mutable value ref
const countRef = useRef<number>(0);

useEffect(() => {
  countRef.current += 1; // No optional chaining needed
});
```

**Important:** DOM refs start as `null`, so use optional chaining or check for null.

### useReducer

Type both state and actions:

```typescript
interface State {
  count: number;
  error: string | null;
}

type Action =
  | { type: "INCREMENT" }
  | { type: "DECREMENT" }
  | { type: "SET_ERROR"; error: string }
  | { type: "RESET" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "INCREMENT":
      return { ...state, count: state.count + 1 };
    case "DECREMENT":
      return { ...state, count: state.count - 1 };
    case "SET_ERROR":
      return { ...state, error: action.error }; // TypeScript knows error exists
    case "RESET":
      return { count: 0, error: null };
    default:
      // Exhaustiveness check
      const _exhaustive: never = action;
      return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, { count: 0, error: null });

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: "INCREMENT" })}>+</button>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>-</button>
    </div>
  );
}
```

### Custom Hooks

Return types are usually inferred, but you can be explicit:

```typescript
// Inferred return type
function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  const toggle = () => setValue(v => !v);
  return { value, toggle };
}

// Explicit return type
function useUser(userId: string): {
  user: User | null;
  loading: boolean;
  error: Error | null;
} {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetchUser(userId)
      .then(setUser)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [userId]);

  return { user, loading, error };
}
```

## Context: Type-Safe Global State

### Basic Context Pattern

```typescript
interface ThemeContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

// Create context with default value
const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  toggleTheme: () => {},
});

// Provider component
function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = () => {
    setTheme(t => (t === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Custom hook for consuming context
function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
```

### Context Without Default Value

When you can't provide a meaningful default:

```typescript
interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

// Allow undefined initially
const AuthContext = createContext<AuthContextType | undefined>(undefined);

function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    const user = await api.login(email, password);
    setUser(user);
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook with runtime check
function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
```

## Generic Components

Generic components are powerful for reusable data display:

```typescript
interface TableProps<T> {
  data: T[];
  columns: {
    key: keyof T;
    header: string;
    render?: (item: T) => React.ReactNode;
  }[];
}

function Table<T>({ data, columns }: TableProps<T>) {
  return (
    <table>
      <thead>
        <tr>
          {columns.map(col => (
            <th key={String(col.key)}>{col.header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i}>
            {columns.map(col => (
              <td key={String(col.key)}>
                {col.render ? col.render(row) : String(row[col.key])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// Usage with type inference
interface User {
  id: number;
  name: string;
  email: string;
}

<Table<User>
  data={users}
  columns={[
    { key: "id", header: "ID" },
    { key: "name", header: "Name" },
    { key: "email", header: "Email" },
  ]}
/>
```

## Forms: Type-Safe Input Handling

### Controlled Input Component

```typescript
interface InputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "email" | "password";
  error?: string;
}

function Input({ label, value, onChange, type = "text", error }: InputProps) {
  return (
    <div>
      <label>{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && <span className="error">{error}</span>}
    </div>
  );
}

// Usage
function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <form>
      <Input
        label="Email"
        value={email}
        onChange={setEmail}
        type="email"
      />
      <Input
        label="Password"
        value={password}
        onChange={setPassword}
        type="password"
      />
    </form>
  );
}
```

### Form State Type

```typescript
interface FormData {
  username: string;
  email: string;
  age: number;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

function useFormValidation(initialValues: FormData) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (field: keyof FormData, value: string | number) => {
    setValues(prev => ({ ...prev, [field]: value }));
    // Clear error when user types
    setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  return { values, errors, handleChange, setErrors };
}
```

## Common Patterns and Utilities

### Discriminated Union for Component Variants

```typescript
type ButtonProps =
  | { variant: "link"; href: string }
  | { variant: "button"; onClick: () => void };

function Button(props: ButtonProps) {
  if (props.variant === "link") {
    return <a href={props.href}>Link</a>;
  }

  return <button onClick={props.onClick}>Button</button>;
}

// TypeScript enforces correct props
<Button variant="link" href="/home" />
<Button variant="button" onClick={() => {}} />
```

### Pick and Omit for Prop Composition

```typescript
interface User {
  id: string;
  name: string;
  email: string;
  password: string;
}

// Only show public fields
type PublicUser = Omit<User, "password">;

// Only need name and email for display
type UserDisplay = Pick<User, "name" | "email">;

function UserCard({ name, email }: UserDisplay) {
  return (
    <div>
      <h3>{name}</h3>
      <p>{email}</p>
    </div>
  );
}
```

### ComponentProps for Extracting Prop Types

```typescript
// Extract props from existing component
type ButtonProps = React.ComponentProps<typeof Button>;

// Extract HTML element props
type DivProps = React.ComponentProps<"div">;
type InputProps = React.ComponentProps<"input">;
```

## TypeScript + React Checklist

Before shipping React components, check:

- [ ] All props are typed (no implicit `any`)
- [ ] Event handlers have proper event types
- [ ] `useState` unions are explicit when needed
- [ ] Refs have correct element types
- [ ] Context providers have runtime checks
- [ ] Generic components use proper constraints
- [ ] No `@ts-ignore` or `as any` (use type guards instead)
- [ ] ESLint rules: `@typescript-eslint/no-explicit-any`

## Conclusion

Type safety in React isn't about making TypeScript happy—it's about catching bugs before they reach production. The patterns I've shared handle 90% of React typing scenarios I encounter.

Key takeaways:

- Extend HTML attributes instead of redefining them
- Use proper event types for handlers
- Make `useState` types explicit for unions and nullable values
- Create custom hooks for context to enforce provider usage
- Use discriminated unions for component variants
- Generic components enable type-safe reusability

Start with these patterns and gradually incorporate more advanced types as needed. Your future self (and teammates) will thank you when bugs are caught at compile time instead of runtime.

What React typing challenge are you facing? Drop a comment below!