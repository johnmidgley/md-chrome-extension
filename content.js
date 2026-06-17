// GitHub Markdown Viewer - Content Script

(function() {
  'use strict';

  // Check if the page is a raw markdown file
  function isMarkdownFile() {
    // Use the pathname so query strings (?token=...) and fragments (#section),
    // which are common on http(s) URLs, don't defeat the extension check.
    const pathname = window.location.pathname.toLowerCase();
    const mdExtensions = ['.md', '.markdown', '.mdown', '.mkd', '.mkdn'];
    return mdExtensions.some(ext => pathname.endsWith(ext));
  }

  // Get the raw markdown content from the page
  function getRawMarkdown() {
    // For file:// URLs, the content is usually in a <pre> tag or body directly
    const pre = document.querySelector('pre');
    if (pre) {
      return pre.textContent;
    }
    return document.body.textContent || document.body.innerText;
  }

  // Configure marked options
  function configureMarked() {
    if (typeof marked === 'undefined') {
      console.error('Marked library not loaded');
      return false;
    }

    // Configure marked with GitHub-like options
    marked.setOptions({
      gfm: true,
      breaks: true,
      headerIds: true,
      mangle: false,
      highlight: function(code, lang) {
        if (typeof hljs !== 'undefined' && lang && hljs.getLanguage(lang)) {
          try {
            return hljs.highlight(code, { language: lang }).value;
          } catch (e) {
            console.warn('Highlight error:', e);
          }
        }
        if (typeof hljs !== 'undefined') {
          try {
            return hljs.highlightAuto(code).value;
          } catch (e) {
            console.warn('Highlight auto error:', e);
          }
        }
        return code;
      }
    });

    return true;
  }

  // Create the rendered markdown container
  function createMarkdownContainer(html) {
    const container = document.createElement('div');
    container.className = 'markdown-body';
    container.innerHTML = html;
    return container;
  }

  // Create the page wrapper with GitHub styling
  function createPageWrapper(container) {
    const wrapper = document.createElement('div');
    wrapper.className = 'md-viewer-wrapper';
    
    // Create header with file name
    const header = document.createElement('div');
    header.className = 'md-viewer-header';
    
    const fileName = decodeURIComponent(window.location.pathname.split('/').pop());
    header.innerHTML = `
      <div class="md-viewer-title">
        <svg class="octicon" viewBox="0 0 16 16" width="16" height="16">
          <path fill-rule="evenodd" d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0113.25 16h-9.5A1.75 1.75 0 012 14.25V1.75zm1.75-.25a.25.25 0 00-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 00.25-.25V4.664a.25.25 0 00-.073-.177l-2.914-2.914a.25.25 0 00-.177-.073H3.75z"></path>
        </svg>
        <span>${fileName}</span>
      </div>
      <div class="md-viewer-actions">
        <button id="md-toggle-raw" class="md-viewer-btn" title="Toggle raw markdown">
          <svg viewBox="0 0 16 16" width="16" height="16">
            <path fill-rule="evenodd" d="M4 1.75C4 .784 4.784 0 5.75 0h5.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0114.25 16h-9.5A1.75 1.75 0 013 14.25V10.5H1.5a.75.75 0 010-1.5H3V7.5H.75a.75.75 0 010-1.5H3V4.5H1.5a.75.75 0 010-1.5H3V1.75zM5.5 4.5h3a.75.75 0 010 1.5h-3V7.5h2a.75.75 0 010 1.5h-2v1.5h3a.75.75 0 010 1.5h-3v2.25c0 .138.112.25.25.25h8.5a.25.25 0 00.25-.25V4.664a.25.25 0 00-.073-.177l-2.914-2.914a.25.25 0 00-.177-.073H5.75a.25.25 0 00-.25.25V4.5z"></path>
          </svg>
          Raw
        </button>
      </div>
    `;
    
    wrapper.appendChild(header);
    
    const content = document.createElement('div');
    content.className = 'md-viewer-content';
    content.appendChild(container);
    wrapper.appendChild(content);
    
    return wrapper;
  }

  // Store original content for toggle
  let originalContent = '';
  let isShowingRaw = false;

  // Toggle between raw and rendered view
  function toggleRawView() {
    const content = document.querySelector('.md-viewer-content');
    const btn = document.querySelector('#md-toggle-raw');
    
    if (isShowingRaw) {
      // Show rendered
      const html = marked.parse(originalContent);
      const container = createMarkdownContainer(html);
      content.innerHTML = '';
      content.appendChild(container);
      btn.classList.remove('active');
    } else {
      // Show raw
      const pre = document.createElement('pre');
      pre.className = 'md-raw-content';
      pre.textContent = originalContent;
      content.innerHTML = '';
      content.appendChild(pre);
      btn.classList.add('active');
    }
    
    isShowingRaw = !isShowingRaw;
  }

  // Add custom styles for the viewer wrapper
  function addCustomStyles() {
    const style = document.createElement('style');
    style.textContent = `
      * {
        box-sizing: border-box;
      }
      
      body {
        margin: 0;
        padding: 0;
        background-color: #0d1117;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif;
      }
      
      .md-viewer-wrapper {
        max-width: 1012px;
        margin: 0 auto;
        padding: 20px;
      }
      
      .md-viewer-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 16px;
        background-color: #161b22;
        border: 1px solid #30363d;
        border-radius: 6px 6px 0 0;
        color: #c9d1d9;
      }
      
      .md-viewer-title {
        display: flex;
        align-items: center;
        gap: 8px;
        font-weight: 600;
        font-size: 14px;
      }
      
      .md-viewer-title .octicon {
        fill: #8b949e;
      }
      
      .md-viewer-actions {
        display: flex;
        gap: 8px;
      }
      
      .md-viewer-btn {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 5px 12px;
        font-size: 12px;
        font-weight: 500;
        color: #c9d1d9;
        background-color: #21262d;
        border: 1px solid #30363d;
        border-radius: 6px;
        cursor: pointer;
        transition: background-color 0.2s;
      }
      
      .md-viewer-btn:hover {
        background-color: #30363d;
      }
      
      .md-viewer-btn.active {
        background-color: #388bfd;
        border-color: #388bfd;
        color: #ffffff;
      }
      
      .md-viewer-btn svg {
        fill: currentColor;
      }
      
      .md-viewer-content {
        padding: 32px;
        background-color: #0d1117;
        border: 1px solid #30363d;
        border-top: none;
        border-radius: 0 0 6px 6px;
      }
      
      .md-raw-content {
        margin: 0;
        padding: 16px;
        background-color: #161b22;
        border-radius: 6px;
        color: #c9d1d9;
        font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace;
        font-size: 13px;
        line-height: 1.5;
        overflow-x: auto;
        white-space: pre-wrap;
        word-wrap: break-word;
      }
      
      /* Light mode support */
      @media (prefers-color-scheme: light) {
        body {
          background-color: #ffffff;
        }
        
        .md-viewer-header {
          background-color: #f6f8fa;
          border-color: #d0d7de;
          color: #1f2328;
        }
        
        .md-viewer-title .octicon {
          fill: #656d76;
        }
        
        .md-viewer-btn {
          color: #1f2328;
          background-color: #f6f8fa;
          border-color: #d0d7de;
        }
        
        .md-viewer-btn:hover {
          background-color: #e8ebef;
        }
        
        .md-viewer-content {
          background-color: #ffffff;
          border-color: #d0d7de;
        }
        
        .md-raw-content {
          background-color: #f6f8fa;
          color: #1f2328;
        }
      }
    `;
    document.head.appendChild(style);
  }

  // Main function to render markdown
  function renderMarkdown() {
    if (!isMarkdownFile()) {
      return;
    }

    // Get the raw markdown content
    originalContent = getRawMarkdown();
    
    if (!originalContent.trim()) {
      return;
    }

    // Configure marked
    if (!configureMarked()) {
      return;
    }

    // Parse markdown to HTML
    const html = marked.parse(originalContent);

    // Clear the body and add our styled content
    document.body.innerHTML = '';
    
    // Add custom styles
    addCustomStyles();
    
    // Create and append the markdown container
    const container = createMarkdownContainer(html);
    const wrapper = createPageWrapper(container);
    document.body.appendChild(wrapper);

    // Set up toggle button
    document.getElementById('md-toggle-raw').addEventListener('click', toggleRawView);

    // Update page title
    const fileName = decodeURIComponent(window.location.pathname.split('/').pop());
    document.title = fileName;
  }

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderMarkdown);
  } else {
    renderMarkdown();
  }
})();
