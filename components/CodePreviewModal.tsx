import React from 'react';

interface CodePreviewModalProps {
  code: string;
  language: string;
  onClose: () => void;
}

const CodePreviewModal: React.FC<CodePreviewModalProps> = ({ code, language, onClose }) => {
  const generateSrcDoc = () => {
    switch (language) {
      case 'html':
      case 'svg':
        return code;
      case 'javascript':
      case 'js':
        return `
          <!DOCTYPE html>
          <html lang="en">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>JavaScript Preview</title>
            <style>
              body { 
                font-family: sans-serif; 
                background-color: #f8f9fa; 
                color: #212529;
                padding: 1rem;
              }
              #root {
                border: 1px dashed #ced4da;
                padding: 1rem;
                min-height: 100px;
                background-color: #fff;
                border-radius: 4px;
              }
              #console {
                margin-top: 1rem;
                background-color: #212529;
                color: #f8f9fa;
                padding: 1rem;
                border-radius: 4px;
                font-family: 'Courier New', Courier, monospace;
                font-size: 0.875rem;
                max-height: 30vh;
                overflow-y: auto;
              }
              .log-entry {
                border-bottom: 1px solid #495057;
                padding: 4px 2px;
                white-space: pre-wrap;
                word-break: break-all;
              }
              .log-entry:last-child {
                border-bottom: none;
              }
              .log-entry.error {
                color: #f94144;
              }
              .log-entry.warn {
                color: #f9c74f;
              }
            </style>
          </head>
          <body>
            <h1>JavaScript Preview</h1>
            <p>Your script is running below. DOM manipulations will appear in the white box.</p>
            <div id="root"></div>
            <h2>Console Output:</h2>
            <div id="console"></div>
            <script>
              const consoleDiv = document.getElementById('console');
              const originalLog = console.log;
              const originalError = console.error;
              const originalWarn = console.warn;

              const createLogEntry = (args, type = 'log') => {
                 const entry = document.createElement('div');
                 entry.className = 'log-entry ' + type;
                 entry.textContent = Array.from(args).map(arg => {
                   try {
                     if (arg instanceof HTMLElement) return arg.outerHTML;
                     return typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg);
                   } catch (e) {
                     return 'Unserializable object';
                   }
                 }).join(' ');
                 consoleDiv.appendChild(entry);
                 consoleDiv.scrollTop = consoleDiv.scrollHeight;
              }
              
              console.log = function(...args) {
                createLogEntry(args, 'log');
                originalLog.apply(console, args);
              };
              console.error = function(...args) {
                createLogEntry(args, 'error');
                originalError.apply(console, args);
              };
              console.warn = function(...args) {
                createLogEntry(args, 'warn');
                originalWarn.apply(console, args);
              };
              
              window.addEventListener('error', function(e) {
                createLogEntry([e.message], 'error');
              });

              try {
                ${code}
              } catch (e) {
                console.error(e.message);
              }
            </script>
          </body>
          </html>
        `;
      case 'css':
        return `
          <!DOCTYPE html>
          <html lang="en">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>CSS Preview</title>
            <style>
              body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"; padding: 1rem; color: #333; }
              ${code}
            </style>
          </head>
          <body>
            <h1>CSS Preview</h1>
            <p>These are sample HTML elements to demonstrate your CSS styles.</p>
            <hr>
            <div class="container">
              <h2>A Heading (h2)</h2>
              <p>This is a paragraph with some <strong>strong</strong> text and an <a href="#">anchor link</a>.</p>
              <button class="btn btn-primary">Primary Button</button>
              <button class="btn btn-secondary">Secondary Button</button>
            </div>
            <section>
              <h3>A smaller heading (h3)</h3>
              <ul>
                <li>List item one</li>
                <li>List item two</li>
                <li>List item three</li>
              </ul>
            </section>
            <div id="unique-element">
              <p>An element with a unique ID.</p>
            </div>
            <form>
                <label for="sample-input">A label:</label>
                <input type="text" id="sample-input" placeholder="Text input placeholder" />
            </form>
          </body>
          </html>
        `;
      default:
        return `<html><body>Preview not available for language: ${language}</body></html>`;
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
    >
      <div 
        className="bg-black/50 border border-cyan-300/30 rounded-lg shadow-2xl w-full max-w-4xl h-[80vh] flex flex-col overflow-hidden"
        style={{ boxShadow: '0 0 25px rgba(0,246,255,0.2)' }}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
      >
        <header className="flex items-center justify-between p-3 border-b border-cyan-300/20 flex-shrink-0">
          <h2 id="preview-modal-title" className="text-lg font-orbitron text-cyan-300">Live Preview</h2>
          <button 
            onClick={onClose}
            className="text-cyan-300/70 hover:text-cyan-300 transition-colors rounded-full p-1 focus:outline-none focus:ring-2 focus:ring-cyan-300"
            aria-label="Close preview"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>
        <div className="flex-1 bg-white">
          <iframe
            srcDoc={generateSrcDoc()}
            title="Code Preview"
            className="w-full h-full border-0"
            sandbox="allow-scripts allow-forms allow-modals allow-pointer-lock allow-popups allow-presentation allow-same-origin"
          />
        </div>
      </div>
    </div>
  );
};

export default CodePreviewModal;