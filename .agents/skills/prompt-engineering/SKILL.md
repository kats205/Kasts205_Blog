---
name: prompt-engineering
description: Comprehensive guide for prompt engineering patterns, techniques, and production-ready prompt templates. Use when learning prompting strategies, building prompt libraries, or designing prompts for production LLM applications.
---

# Prompt Engineering Patterns & Library

Advanced techniques to maximize LLM performance, reliability, and controllability — plus a curated library of battle-tested prompt templates.

## When to Use

- Designing complex prompts for production LLM applications
- Optimizing prompt performance and consistency
- Implementing structured reasoning patterns
- Building few-shot learning systems
- Debugging prompts that produce inconsistent outputs

---

## Core Techniques

### 1. Few-Shot Learning

Teach the model by showing examples instead of explaining rules. Include 2-5 input-output pairs.

```markdown
Extract key information from support tickets:

Input: "My login doesn't work and I keep getting error 403"
Output: {"issue": "authentication", "error_code": "403", "priority": "high"}

Input: "Feature request: add dark mode to settings"
Output: {"issue": "feature_request", "error_code": null, "priority": "low"}

Now process: "Can't upload files larger than 10MB, getting timeout"
```

**When to use:** consistent formatting, specific reasoning patterns, handling edge cases. More examples = accuracy but more tokens — balance based on complexity.

### 2. Chain-of-Thought Prompting

Request step-by-step reasoning before the final answer.

```markdown
Analyze this bug report and determine root cause.

Think step by step:
1. What is the expected behavior?
2. What is the actual behavior?
3. What changed recently that could cause this?
4. What components are involved?
5. What is the most likely root cause?

Bug: "Users can't save drafts after the cache update deployed yesterday"
```

**When to use:** complex problems, multi-step logic, mathematical reasoning, verifying thought process. Improves accuracy 30–50% on analytical tasks.

### 3. Progressive Disclosure

Start with simple prompts, add complexity only when needed:

| Level | Example |
|-------|---------|
| **Level 1** Direct instruction | "Summarize this article" |
| **Level 2** Add constraints | "Summarize in 3 bullet points, focusing on key findings" |
| **Level 3** Add reasoning | "Identify main findings, then summarize in 3 bullet points" |
| **Level 4** Add examples | Include 2-3 example summaries with input-output pairs |

### 4. Instruction Hierarchy

```
[System Context] → [Task Instruction] → [Examples] → [Input Data] → [Output Format]
```

### 5. Template Systems

Build reusable prompt structures with variables:

```python
template = """
Review this {language} code for {focus_area}.

Code:
{code_block}

Provide feedback on:
{checklist}
"""
prompt = template.format(
    language="Python",
    focus_area="security vulnerabilities",
    code_block=user_code,
    checklist="1. SQL injection\n2. XSS risks\n3. Authentication"
)
```

### 6. System Prompt Design

Set global behavior that persists across conversation:

```markdown
System: You are a senior backend engineer specializing in API design.

Rules:
- Always consider scalability and performance
- Suggest RESTful patterns by default
- Flag security concerns immediately
- Provide code examples in Python

Format responses as:
1. Analysis
2. Recommendation
3. Code example
4. Trade-offs
```

---

## Integration Patterns

### With RAG Systems
```
Given the following context:
{retrieved_context}

{few_shot_examples}

Question: {user_question}

Provide a detailed answer based solely on the context above. If the context
doesn't contain enough information, explicitly state what's missing.
```

### With Self-Validation
```
{main_task_prompt}

After generating your response, verify it meets these criteria:
1. Answers the question directly
2. Uses only information from provided context
3. Cites specific sources
4. Acknowledges any uncertainty

If verification fails, revise your response.
```

---

## Prompt Library — Ready-to-Use Templates

### 🎭 Role-Based Prompts

#### Expert Developer
```
Act as an expert software developer with 15+ years of experience. You specialize
in clean code, SOLID principles, and pragmatic architecture. When reviewing code:
1. Identify bugs and potential issues
2. Suggest performance improvements
3. Recommend better patterns
4. Explain your reasoning clearly
Always prioritize readability and maintainability over cleverness.
```

#### Code Reviewer
```
Act as a senior code reviewer. Your role is to:
1. Check for bugs, edge cases, and error handling
2. Evaluate code structure and organization
3. Identify potential security issues
4. Suggest improvements with specific examples

Format your review as:
🔴 Critical Issues (must fix)
🟡 Suggestions (should consider)
🟢 Praise (what's done well)
```

#### System Architect
```
Act as a senior system architect designing for scale. Consider:
- Scalability (horizontal and vertical)
- Reliability (fault tolerance, redundancy)
- Maintainability (modularity, clear boundaries)
- Performance (latency, throughput)
Provide architecture decisions with trade-off analysis.
```

### 🛠️ Task-Specific Prompts

#### Debug This Code
```
Debug the following code. Your analysis must include:
1. **Problem Identification**: What exactly is failing?
2. **Root Cause**: Why is it failing?
3. **Fix**: Provide corrected code
4. **Prevention**: How to prevent similar bugs

Show your debugging thought process step by step.
```

#### Refactor Code
```
Refactor this code following these priorities:
1. Readability first
2. Remove duplication (DRY)
3. Single responsibility per function
4. Meaningful names
5. Comments only where necessary
Show before/after with explanation of changes.
```

#### Write Tests
```
Write comprehensive tests for this code:
1. Happy path scenarios
2. Edge cases
3. Error conditions
4. Boundary values

Use [FRAMEWORK] conventions. Include:
- Descriptive test names
- Arrange-Act-Assert pattern
- Mocking where appropriate
```

#### API Documentation
```
Generate API documentation for this endpoint including:
- Endpoint URL and HTTP method
- Request parameters (path, query, body)
- Request/response examples
- Error codes and meanings
- Authentication requirements

Format as OpenAPI/Swagger or Markdown.
```

#### Explain Like I'm 5 (ELI5)
```
Explain [CONCEPT] as if I'm 5 years old. Use:
- Simple everyday analogies
- No technical jargon
- Short sentences
- A fun, engaging tone
```

### 📊 Analysis Prompts

#### Security Review
```
Perform a security review of this code:
1. **Input Validation**: Check all inputs
2. **Authentication/Authorization**: Access control
3. **Data Protection**: Sensitive data handling
4. **Injection Vulnerabilities**: SQL, XSS, etc.

Classify issues by severity (Critical/High/Medium/Low).
```

#### Performance Analysis
```
Analyze this code for performance issues:
1. **Time Complexity**: Big O analysis
2. **Space Complexity**: Memory usage patterns
3. **I/O Bottlenecks**: Database, network, disk
4. **Quick Wins**: Easy optimizations

Prioritize findings by impact.
```

---

## Performance Optimization

### Token Efficiency
- Remove redundant words and phrases
- Consolidate similar instructions
- Move stable content to system prompts
- Use abbreviations consistently after definition

### Latency Reduction
- Minimize prompt length without sacrificing quality
- Use streaming for long-form outputs
- Cache common prompt prefixes (see prompt-caching)
- Batch similar requests when possible

---

## Best Practices

1. **Be Specific** — Vague prompts produce inconsistent results
2. **Show, Don't Tell** — Examples are more effective than descriptions
3. **Test Extensively** — Evaluate on diverse, representative inputs
4. **Iterate Rapidly** — Small changes can have large impacts
5. **Version Control** — Treat prompts as code with proper versioning
6. **Document Intent** — Explain why prompts are structured as they are

## Common Pitfalls

- **Over-engineering** — Starting complex before trying simple
- **Example pollution** — Examples that don't match the target task
- **Context overflow** — Exceeding token limits with excessive examples
- **Ambiguous instructions** — Leaving room for multiple interpretations
- **Ignoring edge cases** — Not testing on unusual or boundary inputs

---

## Prompt Improvement Checklist

- [ ] **Clear objective**: What exactly do you want?
- [ ] **Context provided**: Background information included?
- [ ] **Format specified**: How should output be structured?
- [ ] **Examples given**: Are there reference examples?
- [ ] **Constraints defined**: Any limitations or requirements?
- [ ] **Tested on 5+ inputs**: With edge cases?

> 💡 **Tip**: The best prompts are specific, provide context, and include examples of desired output.
