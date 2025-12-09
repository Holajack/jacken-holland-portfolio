---
title: "Understanding AI Model Capabilities and Limitations"
date: "2024-12-08"
excerpt: "A practical guide to what LLMs can and cannot do, with real-world examples, failure modes, and strategies for building reliable AI-powered applications."
author: "Jacken Holland"
tags: ["AI", "Machine Learning", "LLMs", "Software Engineering", "Best Practices"]
readTime: "8 min read"
---

Large Language Models (LLMs) are powerful tools, but treating them as magic black boxes leads to brittle systems and disappointed users. After building multiple production AI applications, I've learned that success requires understanding both what these models can do brilliantly and where they fail predictably.

Let's cut through the hype and examine the actual capabilities and limitations of modern LLMs.

## What LLMs Excel At

### 1. Pattern Recognition and Code Generation

LLMs have internalized patterns from billions of lines of code. They excel at recognizing common coding patterns and generating boilerplate.

```python
# Prompt: "Create a Python decorator for caching function results"

# LLMs consistently generate quality solutions like:
from functools import wraps
from typing import Callable, Any
import hashlib
import json

def cache_result(ttl_seconds: int = 300):
    """
    Decorator that caches function results in memory.

    Args:
        ttl_seconds: Time to live for cached results
    """
    cache = {}

    def decorator(func: Callable) -> Callable:
        @wraps(func)
        def wrapper(*args, **kwargs) -> Any:
            # Create cache key from function name and arguments
            key_data = {
                'func': func.__name__,
                'args': args,
                'kwargs': kwargs
            }
            cache_key = hashlib.md5(
                json.dumps(key_data, sort_keys=True).encode()
            ).hexdigest()

            # Check cache
            if cache_key in cache:
                result, timestamp = cache[cache_key]
                if time.time() - timestamp < ttl_seconds:
                    return result

            # Execute and cache
            result = func(*args, **kwargs)
            cache[cache_key] = (result, time.time())
            return result

        return wrapper
    return decorator
```

**Why this works:** The decorator pattern is well-represented in training data. LLMs can reliably reproduce it with variations.

### 2. Text Transformation and Formatting

LLMs shine at restructuring, summarizing, and reformatting text—tasks that would require complex parsing logic manually.

```javascript
// Converting unstructured data to structured format
const prompt = `
Convert this text to JSON:
"John Doe, age 32, works as a Software Engineer at Acme Corp,
lives in San Francisco, email john@example.com"
`;

// LLM output:
{
  "name": "John Doe",
  "age": 32,
  "occupation": "Software Engineer",
  "company": "Acme Corp",
  "location": "San Francisco",
  "email": "john@example.com"
}
```

**Real-world application:** I use this for parsing inconsistent API responses, extracting structured data from logs, and normalizing user inputs.

### 3. Code Explanation and Documentation

LLMs excel at reading code and generating clear explanations—often better than human-written comments.

```typescript
// Complex regex that LLMs can explain clearly
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// Prompt: "Explain this regex in plain English"
// LLM response breaks it down:
// - ^: Start of string
// - [a-zA-Z0-9._%+-]+: One or more characters (letters, numbers, dots, etc.)
// - @: Literal @ symbol
// - [a-zA-Z0-9.-]+: Domain name characters
// - \.: Literal dot
// - [a-zA-Z]{2,}$: Two or more letters for TLD, end of string
```

### 4. Boilerplate and Scaffolding

Generating project structures, test files, configuration—tasks that are tedious but follow patterns.

```python
# Prompt: "Generate pytest tests for this function"

def calculate_discount(price: float, discount_percent: float) -> float:
    """Calculate final price after discount."""
    if discount_percent < 0 or discount_percent > 100:
        raise ValueError("Discount must be between 0 and 100")
    return price * (1 - discount_percent / 100)

# LLM generates comprehensive tests:
import pytest
from decimal import Decimal

def test_calculate_discount_valid():
    assert calculate_discount(100, 10) == 90.0
    assert calculate_discount(50, 50) == 25.0
    assert calculate_discount(100, 0) == 100.0

def test_calculate_discount_invalid():
    with pytest.raises(ValueError):
        calculate_discount(100, -10)
    with pytest.raises(ValueError):
        calculate_discount(100, 101)

def test_calculate_discount_edge_cases():
    assert calculate_discount(100, 100) == 0.0
    assert calculate_discount(0, 50) == 0.0

def test_calculate_discount_float_precision():
    result = calculate_discount(99.99, 15.5)
    assert abs(result - 84.491) < 0.01
```

**Why this is valuable:** LLMs don't just generate happy-path tests—they think about edge cases, error conditions, and float precision issues.

## What LLMs Struggle With

### 1. Mathematical Precision

LLMs are probabilistic text generators, not calculators. They approximate math but make arithmetic errors.

```python
# Simple but revealing test
prompt = "What is 873 × 647?"

# LLM response might be: "564,831"
# Actual answer: 564,831

# Sometimes correct, but for the wrong reasons
# They're not computing—they're predicting likely digit sequences
```

**Solution:** Use LLMs for reasoning about math problems, but verify calculations programmatically.

```python
# Good: Use LLM to understand the problem
problem = "If I invest $1000 at 5% annual interest compounded monthly, how much after 3 years?"

# LLM breaks down the approach:
# - Use compound interest formula: A = P(1 + r/n)^(nt)
# - P = 1000, r = 0.05, n = 12, t = 3

# But do the actual calculation in code:
P = 1000
r = 0.05
n = 12
t = 3
A = P * (1 + r/n) ** (n * t)
print(f"${A:.2f}")  # $1161.47
```

### 2. Temporal Awareness

LLMs don't know what "today" is or what happened "yesterday." Their knowledge has a cutoff date, and they can't access real-time information.

```python
# This will fail or hallucinate
prompt = "What was the S&P 500 closing price yesterday?"

# LLM might make up a plausible number
# It doesn't know the current date or have access to market data
```

**Solution:** Combine LLMs with external data sources.

```python
import requests
from datetime import datetime, timedelta

def get_stock_price_with_llm(symbol: str):
    # Get real data from API
    yesterday = datetime.now() - timedelta(days=1)
    api_data = requests.get(f"https://api.example.com/stock/{symbol}?date={yesterday}")
    price_data = api_data.json()

    # Use LLM to interpret and explain
    prompt = f"""
    The {symbol} stock data shows:
    - Open: ${price_data['open']}
    - Close: ${price_data['close']}
    - Volume: {price_data['volume']}

    Analyze this trading day and explain what the volume suggests.
    """

    # LLM provides interpretation, data provides facts
```

### 3. Consistency Across Calls

The same prompt can yield different responses. This non-determinism is problematic for applications requiring consistency.

```python
# Same prompt, different runs
prompt = "List the top 3 Python web frameworks"

# Run 1: ["Django", "Flask", "FastAPI"]
# Run 2: ["Flask", "Django", "FastAPI"]
# Run 3: ["Django", "FastAPI", "Flask"]

# Content is similar but order varies
```

**Solution:** Use temperature=0 for deterministic tasks and validate outputs programmatically.

```python
from openai import OpenAI
client = OpenAI()

response = client.chat.completions.create(
    model="gpt-4",
    temperature=0,  # More deterministic
    messages=[{
        "role": "user",
        "content": "Extract email addresses from this text: ..."
    }]
)

# Then validate the extraction
import re
extracted = response.choices[0].message.content
emails = re.findall(r'[\w\.-]+@[\w\.-]+\.\w+', extracted)
```

### 4. Long-Form Accuracy Degradation

As response length increases, factual accuracy tends to decrease. LLMs can start strong but drift into hallucination.

```python
# Asking for a long technical explanation
prompt = "Explain the entire OAuth 2.0 flow in detail, including all grant types"

# First few paragraphs: Usually accurate
# Middle section: Mixing correct and incorrect details
# End: Higher chance of hallucination or confabulation
```

**Solution:** Break long tasks into smaller, verifiable chunks.

```python
# Instead of one massive prompt:
topics = [
    "OAuth 2.0 Authorization Code Flow",
    "OAuth 2.0 Implicit Flow",
    "OAuth 2.0 Client Credentials Flow",
    "OAuth 2.0 Resource Owner Password Flow"
]

explanations = []
for topic in topics:
    response = get_llm_response(f"Explain {topic} concisely")
    explanations.append(response)

# Combine and verify each section individually
```

### 5. Following Complex Constraints

LLMs struggle with multiple simultaneous constraints, especially when they conflict.

```python
# Difficult prompt with many constraints
prompt = """
Write a function that:
1. Must be exactly 10 lines (not 9, not 11)
2. Uses only variables named after fruits
3. Implements binary search
4. Has no comments
5. Returns both the index and the value
6. Uses type hints
"""

# LLMs will satisfy some constraints but often break others
# They prioritize common patterns over unusual constraints
```

**Solution:** Prioritize constraints and validate programmatically.

```python
def validate_llm_output(code: str, constraints: dict) -> bool:
    lines = code.strip().split('\n')

    # Check line count
    if len(lines) != constraints['exact_lines']:
        return False

    # Check for comments
    if any('//' in line or '#' in line for line in lines):
        return False

    # Additional validation...
    return True

# Regenerate until constraints are met
max_attempts = 5
for attempt in range(max_attempts):
    code = get_llm_generated_code(prompt)
    if validate_llm_output(code, constraints):
        break
```

## Critical Limitations to Understand

### Hallucination: The Silent Killer

LLMs generate plausible-sounding but completely false information. This is particularly dangerous because the output *seems* authoritative.

```python
# Dangerous: Asking about niche or non-existent things
prompt = "Explain the quantum_optimizer library in Python"

# LLM might confidently describe a library that doesn't exist
# Complete with fake API examples and usage patterns
```

**Mitigation strategies:**

1. **Retrieval-Augmented Generation (RAG):** Ground responses in real documents

```python
from langchain.vectorstores import Chroma
from langchain.embeddings import OpenAIEmbeddings

# Index real documentation
docs = load_documentation("./python-docs/")
vectorstore = Chroma.from_documents(docs, OpenAIEmbeddings())

# Retrieve relevant context before querying LLM
relevant_docs = vectorstore.similarity_search(query, k=3)
context = "\n".join([doc.page_content for doc in relevant_docs])

prompt = f"""
Using ONLY the following documentation, answer the question.
If the answer isn't in the docs, say so.

Documentation:
{context}

Question: {query}
"""
```

2. **Citation requirements:** Force the model to cite sources

```python
prompt = """
Answer this question and cite specific line numbers from the codebase.
Format: [filename:line_number]

Question: How does the authentication middleware work?
"""
```

3. **Confidence scoring:** Ask the model to rate its certainty

```python
prompt = """
Answer the question and rate your confidence (0-100).
If confidence < 70, explain what information is missing.

Question: What is the default timeout for Redis connections in our config?
"""
```

### Context Window Limitations

Even with 128K-200K token context windows, there are practical limits.

**What fits in 200K tokens (~150K words):**
- 50-100 medium-sized code files
- A medium-length book
- Several hours of transcription

**What doesn't fit:**
- Entire large codebases (Linux kernel, Chromium)
- Multiple books
- Days of logs

**Solution:** Implement intelligent chunking and retrieval.

```python
def analyze_large_codebase(codebase_path):
    # Don't dump everything into context
    # Build an index and retrieve relevant parts

    from pathlib import Path

    files = list(Path(codebase_path).rglob("*.py"))

    # Create semantic index
    embeddings = create_embeddings(files)

    # User asks a question
    query = "How does error handling work?"

    # Retrieve only relevant files
    relevant_files = semantic_search(query, embeddings, top_k=10)

    # Now query LLM with focused context
    context = "\n\n".join([f.read_text() for f in relevant_files])
    response = query_llm(f"Given this code:\n{context}\n\nQuestion: {query}")
```

## Building Reliable AI Systems

### 1. Layer Validation

Never trust LLM output directly in production.

```python
class SafeLLMClient:
    def __init__(self, validator):
        self.client = OpenAI()
        self.validator = validator

    def generate_code(self, prompt: str) -> str:
        response = self.client.chat.completions.create(
            model="gpt-4",
            messages=[{"role": "user", "content": prompt}]
        )

        code = response.choices[0].message.content

        # Validate before returning
        if not self.validator.is_safe(code):
            raise ValueError("Generated code failed safety checks")

        if not self.validator.syntax_valid(code):
            raise ValueError("Generated code has syntax errors")

        return code
```

### 2. Fallback Strategies

Plan for LLM failures.

```python
def get_response_with_fallback(prompt: str) -> str:
    try:
        # Try primary model
        return query_gpt4(prompt)
    except RateLimitError:
        # Fallback to faster/cheaper model
        return query_gpt35(prompt)
    except Exception as e:
        # Fallback to deterministic response
        logger.error(f"LLM failed: {e}")
        return get_template_response(prompt)
```

### 3. Human-in-the-Loop

For critical operations, require human validation.

```python
def generate_database_migration(schema_change: str) -> str:
    # LLM generates migration
    migration = llm.generate(f"Create SQL migration for: {schema_change}")

    # Show to human before applying
    print("Generated migration:")
    print(migration)

    confirmation = input("Apply this migration? (yes/no): ")
    if confirmation.lower() != "yes":
        raise ValueError("Migration rejected by user")

    return migration
```

## Practical Guidelines

**Use LLMs for:**
- Code generation and scaffolding
- Explaining complex code
- Text transformation and summarization
- Brainstorming and ideation
- Generating test cases
- Documenting code

**Don't use LLMs for:**
- Precise calculations (use math libraries)
- Real-time data (use APIs)
- Cryptographic operations (use tested libraries)
- Life-critical decisions (always require human oversight)
- Compliance-sensitive operations (layer validation)

## Conclusion

LLMs are transformative tools, but they're tools—not magic. Understanding their capabilities and limitations is essential for building reliable systems.

The key to success: **Combine LLM strengths (pattern recognition, code generation, explanation) with deterministic systems (calculation, validation, data retrieval) to create robust, production-ready applications.**

Treat LLMs as junior developers who are very fast, incredibly well-read, but occasionally confidently wrong. Give them clear instructions, validate their work, and you'll build amazing things together.
