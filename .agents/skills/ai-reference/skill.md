---
name: "populate-doc-references"
description: "Triggers on Pull Requests when documentation Markdown files contain [AI-REF: ...] placeholders."
---

# Instructions
1. Scan all modified `.md` or `.mdx` files in the `docs/` directory.
2. If you find a pattern matching `[AI-REF: <Topic>, <Subtopic>, <Context>]`:
   - Treat `<Topic>` as the primary technical subject.
   - Treat `<Subtopic>` as the secondary technical subject, 
   - Treat `<Context>` as additional background information. The subtopic may be empty, in which case it will be just `<Topic>, <Context>`
3. Call an LLM to generate a brief definition or reference or architectural reference for that topic-subtopic pair, keeping in mind the context.
4. Replace the raw `[AI-REF: ...]` text string in the file with a fully-formed React component block:
   ```mdx
   <AIReference 
     topic="<Topic>" 
     subtopic="Reference Guide" 
     context="<Context>">
     {Generated reference data markdown goes here}
   </AIReference>
   ```
