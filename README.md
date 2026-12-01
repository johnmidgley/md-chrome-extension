# GitHub Markdown Viewer

A Chrome extension that renders Markdown files with beautiful GitHub-style formatting.

## Features

- **GitHub Flavored Markdown (GFM)** - Full support for tables, task lists, strikethrough, and more
- **Syntax Highlighting** - Code blocks are highlighted using highlight.js
- **Dark/Light Mode** - Automatically matches your system preference
- **Raw Toggle** - Switch between rendered and raw markdown view
- **Local & Remote File Support** - View `.md` files from your filesystem (`file://`) or served over the web (`http://` / `https://`, e.g. raw GitHub links)
- **Safe Rendering** - Rendered HTML is sanitized with DOMPurify, so markdown from the web can't run scripts

## Installation

### From Source (Developer Mode)

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top-right corner)
4. Click "Load unpacked"
5. Select the `md-viewer-extension` folder

### Enable File Access

To view local markdown files:

1. Go to `chrome://extensions/`
2. Find "GitHub Markdown Viewer"
3. Click "Details"
4. Enable "Allow access to file URLs"

## Usage

Open any `.md`, `.markdown`, `.mdown`, `.mkd`, or `.mkdn` file in Chrome — either from your filesystem (`file://`) or from a web server (`http://` / `https://`, such as a raw GitHub URL). The extension will automatically render it with GitHub styling.

> **Note:** For remote files, the server must serve the markdown as displayable text (`Content-Type: text/plain` or `text/markdown`). If a server sends the file as a download (`application/octet-stream`) or as pre-rendered HTML, Chrome won't expose the raw markdown for the extension to render. HTML pages whose URL happens to end in `.md` (such as a file view on github.com) are left untouched.

### Supported Markdown Features

- Headings (H1-H6)
- Paragraphs and line breaks
- **Bold** and *italic* text
- ~~Strikethrough~~
- `Inline code` and code blocks with syntax highlighting
- [Links](https://example.com)
- Images
- Blockquotes
- Ordered and unordered lists
- Task lists `- [x] completed`
- Tables
- Horizontal rules
- HTML (limited support)

### Code Block Languages

The extension supports syntax highlighting for many languages including:

- JavaScript/TypeScript
- Python
- Ruby
- Go
- Rust
- Java
- C/C++
- HTML/CSS
- JSON/YAML
- Bash/Shell
- And many more...

## File Structure

```
md-viewer-extension/
├── manifest.json          # Extension manifest
├── content.js             # Content script for rendering
├── popup.html             # Extension popup UI
├── styles/
│   ├── github-markdown.css  # GitHub markdown styles
│   └── highlight.css        # Syntax highlighting styles
├── lib/
│   ├── marked.min.js        # Markdown parser
│   └── highlight.min.js     # Syntax highlighter
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md
```

## Development

### Dependencies

- [Marked](https://marked.js.org/) - Markdown parser
- [highlight.js](https://highlightjs.org/) - Syntax highlighting

### Building

No build step required. The extension uses pre-minified libraries.

To update dependencies:

1. Download the latest `marked.min.js` from [cdnjs](https://cdnjs.com/libraries/marked)
2. Download the latest `highlight.min.js` from [cdnjs](https://cdnjs.com/libraries/highlight.js)
3. Place them in the `lib/` folder

## License

MIT License
