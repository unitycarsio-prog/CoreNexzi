import React from 'react';
import { Message } from '../types';
import UserIcon from './icons/UserIcon';
import BotIcon from './icons/BotIcon';
import CodeBlock from './CodeBlock';

interface ChatBubbleProps {
  message: Message;
  isLoading?: boolean;
}

const renderMarkdown = (text: string) => {
    const formattedText = text
      .trim()
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-cyan-300">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code class="bg-black/30 px-1 py-0.5 rounded-sm text-cyan-400 font-mono text-xs">$1</code>')
      .replace(/\n/g, '<br />');
    
    if (!formattedText) return null;
  
    return <div className="prose prose-invert prose-sm text-white leading-relaxed" dangerouslySetInnerHTML={{ __html: formattedText }} />;
};


const ChatBubble: React.FC<ChatBubbleProps> = ({ message, isLoading = false }) => {
  const { role, text, sources } = message;
  const isUser = role === 'user';

  const bubbleClasses = isUser
    ? 'bg-fuchsia-500/10 border border-fuchsia-500/20 self-end rounded-br-none'
    : 'bg-cyan-500/10 border border-cyan-500/20 self-start rounded-bl-none';
  
  const containerClasses = isUser
    ? 'flex items-end justify-end'
    : 'flex items-end justify-start';
  
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center h-6">
          <span className="w-2 h-2 bg-cyan-300 rounded-full animate-pulse" style={{ animationDuration: '1.5s' }}></span>
        </div>
      );
    }
    
    const parts = text.split(/(```(?:[\w-]*\n)?[\s\S]*?```)/g);

    return parts.map((part, index) => {
        const codeBlockRegex = /^```([\w-]*)?\n?([\s\S]*?)```$/;
        const match = part.match(codeBlockRegex);
  
        if (match) {
          const language = match[1] || '';
          const code = match[2] || '';
          return <CodeBlock key={index} language={language} code={code.trim()} />;
        } else if (part.trim()){
          return <React.Fragment key={index}>{renderMarkdown(part)}</React.Fragment>;
        }
        return null;
    });
  };

  return (
    <div className={`${containerClasses} w-full`}>
      {!isUser && (
        <div className="flex-shrink-0 mr-3">
          <BotIcon />
        </div>
      )}
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={`px-4 py-3 rounded-2xl text-white max-w-5xl shadow-md backdrop-blur-sm ${bubbleClasses}`}>
           {renderContent()}
           {sources && sources.length > 0 && (
            <div className="mt-3 pt-3 border-t border-cyan-500/20 text-xs">
                <h4 className="font-bold text-cyan-300/80 mb-2">Sources:</h4>
                <ol className="list-decimal list-inside space-y-1.5">
                    {sources.map((source, index) => (
                        <li key={index}>
                            <a 
                                href={source.web.uri} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-cyan-400/90 hover:text-cyan-300 hover:underline"
                                title={source.web.title}
                            >
                                {source.web.title || new URL(source.web.uri).hostname}
                            </a>
                        </li>
                    ))}
                </ol>
            </div>
        )}
        </div>
      </div>
      {isUser && (
        <div className="flex-shrink-0 ml-3">
          <UserIcon />
        </div>
      )}
    </div>
  );
};

export default ChatBubble;