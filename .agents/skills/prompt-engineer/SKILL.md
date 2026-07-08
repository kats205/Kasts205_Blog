---
name: prompt-engineer
description: Transforms raw user prompts into highly optimized, structured, execution-ready instructions for any LLM. Use when a prompt returns inconsistent results, needs better output quality, or when designing system prompts for AI agents.
---

# Prompt Engineer

Transforms weak, vague, or inconsistent prompts into precision-engineered instructions that reliably produce high-quality outputs from any LLM (Claude, Gemini, GPT-4, Llama, etc.).

## When to Use

- A prompt returns inconsistent, vague, or hallucinated results
- Designing system prompts for AI agents or chatbots
- Need structured/JSON output from an LLM reliably
- Want to reduce token usage without sacrificing quality
- Implementing chain-of-thought reasoning for complex tasks

---

## Step 1: Diagnose the Weak Prompt

| Problem | Symptom | Fix |
|---------|---------|-----|
| Too vague | Generic, unhelpful answers | Add role + context + constraints |
| No structure | Unformatted, hard-to-parse output | Specify output format explicitly |
| Hallucination | Confident wrong answers | Add "say I don't know if unsure" |
| Inconsistent | Different answers each run | Add few-shot examples |
| Too long | Verbose, padded responses | Add length constraints |

---

## Step 2: Apply the RSCIT Framework

Every optimized prompt should have:

- **R** — **Role**: Who is the AI in this interaction?
- **S** — **Situation**: What context does it need?
- **C** — **Constraints**: What are the rules and limits?
- **I** — **Instructions**: What exactly should it do?
- **T** — **Template**: What should the output look like?

**Before (weak):**
```
Explain machine learning.
```

**After (optimized with RSCIT):**
```
You are a senior ML engineer explaining concepts to a junior developer.

Context: The developer has 1 year of Python experience but no ML background.

Task: Explain supervised machine learning in simple terms.

Constraints:
- Use an analogy from everyday life
- Maximum 200 words
- No mathematical formulas
- End with one actionable next step

Format: Plain prose, no bullet points.
```

---

## Step 3: Select a Framework

| Task Type | Recommended Framework | Rationale |
|-----------|-----------------------|-----------|
| **Role-based tasks** | **RTF** (Role-Task-Format) | Clear role definition + output format |
| **Step-by-step reasoning** | **Chain of Thought (CoT)** | Encourages explicit reasoning steps |
| **Structured projects** | **RISEN** (Role, Instructions, Steps, End goal, Narrowing) | Comprehensive structure for complex work |
| **Complex design/analysis** | **RODES** (Role, Objective, Details, Examples, Sense check) | Balances detail with validation |
| **Summarization** | **Chain of Density** | Iterative refinement to essential info |
| **Communication/audience** | **RACE** (Role, Audience, Context, Expectation) | Audience-aware messaging |
| **Investigation** | **RISE** (Research, Investigate, Synthesize, Evaluate) | Systematic analytical approach |
| **Goal-setting** | **CLEAR** | Goal clarity and actionability |

**Blending:** Combine 2-3 frameworks when task spans multiple types. Simple tasks → single framework.

---

## Step 4: Prompt Compression

Reduce token count without losing effectiveness:

```
# Verbose (expensive)
"Please carefully analyze the following code and provide a detailed explanation
of what it does, how it works, and any potential issues you might find."

# Compressed (efficient, same quality)
"Analyze this code: explain what it does, how it works, and flag any issues."
```

---

## Step 5: Patterns by Task Type

### Chain-of-Thought (CoT)
```
Solve this problem step by step. Only provide the final answer after completing
all reasoning steps.

Problem: [your problem here]

Step 1: [identify what's given]
Step 2: [identify what's needed]
Step 3: [apply logic/formula]
Step 4: [verify the answer]

Final Answer:
```

### Structured JSON Output
```
Extract the following information from the text below and return it as valid JSON only.
Do not include any explanation or markdown — just the raw JSON object.

Schema:
{
  "name": string,
  "email": string | null,
  "company": string | null
}

Text: [input text here]
```

### Reduce Hallucination
```
Answer the following question based ONLY on the provided context.
If the answer is not in the context, respond with exactly:
"I don't have enough information to answer this."
Do not make up or infer information not present.

Context: [your context here]
Question: [your question here]
```

### Few-Shot Examples
```
Classify the sentiment of customer reviews as POSITIVE, NEGATIVE, or NEUTRAL.

Examples:
Review: "This product exceeded my expectations!" -> POSITIVE
Review: "It arrived broken and support was useless." -> NEGATIVE
Review: "Product works as described, nothing special." -> NEUTRAL

Now classify:
Review: "[your review here]" ->
```

---

## Best Practices

- ✅ Always specify the output format (JSON, markdown, plain text, bullet list)
- ✅ Use delimiters (```, ---) to separate instructions from content
- ✅ Test prompts with edge cases (empty input, unusual data)
- ✅ Add "think step by step" for math, logic, or multi-step tasks
- ✅ Adapt prompt length to input complexity (simple → short, complex → detailed)
- ❌ Don't use negative-only instructions — add positive alternatives
- ❌ Don't assume the model knows your codebase context — always include it
- ❌ Don't use the same prompt across different models without testing

---

## Prompt Audit Checklist

Before using a prompt in production:

- [ ] Does it have a clear role/persona?
- [ ] Is the output format explicitly defined?
- [ ] Are edge cases handled?
- [ ] Has it been tested on 5+ varied inputs?
- [ ] Is hallucination risk addressed for factual tasks?

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Model ignores format instructions | Move format to the END of prompt; use strong language: "You MUST return only valid JSON." |
| Inconsistent results between runs | Lower temperature (0.0–0.3 for factual tasks); add more few-shot examples |
| Output is too long | Add explicit limits: "Respond in exactly 3 bullet points, each under 20 words." |
