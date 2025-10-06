import React, { useState, useRef, useEffect } from 'react';

interface MessageInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto'; // Reset height to recalculate on each input change
      textarea.style.height = `${textarea.scrollHeight}px`; // Set height to content height
    }
  }, [input]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit(e as any);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-start space-x-3 w-full">
      <textarea
        ref={textareaRef}
        rows={1}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask NexziCore anything"
        disabled={isLoading}
        className="flex-1 bg-black/50 border border-cyan-300/20 rounded-lg py-2 px-4 text-white placeholder-cyan-300/40 focus:outline-none focus:ring-2 focus:ring-cyan-300/50 disabled:opacity-50 transition-all duration-200 resize-none"
        style={{maxHeight: '200px'}}
      />
      <button
        type="submit"
        disabled={isLoading || !input.trim()}
        className="text-cyan-300 rounded-full p-2 disabled:text-cyan-300/30 disabled:cursor-not-allowed transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent focus:ring-cyan-300/50 group flex-shrink-0"
        aria-label="Send message"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" style={{ filter: 'drop-shadow(0 0 5px rgba(0,246,255,0.7))' }} />
        </svg>
      </button>
    </form>
  );
};

export default MessageInput;