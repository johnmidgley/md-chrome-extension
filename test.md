# Test Markdown File

This is a test file to verify the GitHub Markdown Viewer extension.

## Features Demo

### Text Formatting

This is **bold text** and this is *italic text*. You can also do ~~strikethrough~~.

Here's some `inline code` for demonstration.

### Code Block

```javascript
function greet(name) {
  console.log(`Hello, ${name}!`);
  return {
    message: 'Welcome',
    timestamp: Date.now()
  };
}

greet('World');
```

```python
def fibonacci(n):
    """Generate Fibonacci sequence"""
    a, b = 0, 1
    for _ in range(n):
        yield a
        a, b = b, a + b

list(fibonacci(10))
```

### Tables

| Feature | Status | Notes |
|---------|--------|-------|
| GFM Support | ✅ | Full support |
| Syntax Highlighting | ✅ | Multiple languages |
| Dark Mode | ✅ | System preference |
| Tables | ✅ | Like this one! |

### Task List

- [x] Create manifest.json
- [x] Implement content script
- [x] Add GitHub-style CSS
- [x] Include syntax highlighting
- [ ] Submit to Chrome Web Store

### Blockquote

> "The best way to predict the future is to invent it."
> 
> — Alan Kay

### Links and Images

Check out [GitHub](https://github.com) for more!

### Lists

**Unordered:**
- Item one
- Item two
  - Nested item
  - Another nested item
- Item three

**Ordered:**
1. First step
2. Second step
3. Third step

---

*Rendered with GitHub Markdown Viewer*
