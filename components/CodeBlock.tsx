import React, { useState, useEffect, useRef } from 'react';
import CopyIcon from './icons/CopyIcon';
import CheckIcon from './icons/CheckIcon';
import CodePreviewModal from './CodePreviewModal';
import EyeIcon from './icons/EyeIcon';

declare const hljs: any;

interface CodeBlockProps {
  language: string;
  code: string;
}

const PREVIEWABLE_LANGUAGES = ['html', 'css', 'javascript', 'js', 'svg'];

const CodeBlock: React.FC<CodeBlockProps> = ({ language, code }) => {
  const codeRef = useRef<HTMLElement>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const isPreviewable = PREVIEWABLE_LANGUAGES.includes(language.toLowerCase());

  useEffect(() => {
    if (codeRef.current) {
      hljs.highlightElement(codeRef.current);
    }
  }, [code, language]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <>
      <div className="bg-black/50 border border-cyan-300/20 rounded-lg my-2 text-sm overflow-hidden relative font-mono">
        <div className="flex justify-between items-center px-4 py-1.5 bg-black/30 border-b border-cyan-300/20">
          <span className="text-cyan-300/70 text-xs select-none">{language || 'code'}</span>
          <div className="flex items-center gap-4">
            {isPreviewable && (
                <button onClick={() => setShowPreview(true)} className="text-cyan-300/70 hover:text-cyan-300 transition-colors duration-200 flex items-center gap-1.5 text-xs">
                    <EyeIcon className="h-4 w-4" />
                    Preview
                </button>
            )}
            <button onClick={handleCopy} className="text-cyan-300/70 hover:text-cyan-300 transition-colors duration-200 flex items-center gap-1.5 text-xs">
              {isCopied ? (
                <>
                  <CheckIcon className="h-4 w-4" />
                  Copied!
                </>
              ) : (
                <>
                  <CopyIcon className="h-4 w-4" />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>
        <pre className="p-4 overflow-x-auto">
          <code ref={codeRef} className={`language-${language}`}>
            {code}
          </code>
        </pre>
      </div>
      {showPreview && isPreviewable && (
        <CodePreviewModal
          code={code}
          language={language.toLowerCase()}
          onClose={() => setShowPreview(false)}
        />
      )}
    </>
  );
};

export default CodeBlock;