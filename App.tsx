import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Message, GroundingChunk } from './types';
import { generateContentStreamWithSearch } from './services/geminiService';
import ChatBubble from './components/ChatBubble';
import MessageInput from './components/MessageInput';
import About from './components/pages/About';
import Contact from './components/pages/Contact';
import PrivacyPolicy from './components/pages/PrivacyPolicy';
import { Content } from '@google/genai';


const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: "Hello! I am NexziCore, your versatile AI assistant created by Shashwat Ranjan Jha. I can help with coding problems, answer questions on any topic with live web search, and much more. How can I assist you today?",
    },
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<'chat' | 'about' | 'contact' | 'privacy'>('chat');
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (currentPage === 'chat') {
      scrollToBottom();
    }
  }, [messages, scrollToBottom, currentPage]);

  const handleSendMessage = async (userInput: string) => {
    if (!userInput.trim()) return;

    const newUserMessage: Message = { role: 'user', text: userInput };
    setMessages(prevMessages => [...prevMessages, newUserMessage]);
    setIsLoading(true);

    try {
      const history: Content[] = messages
        .filter((msg, index) => !(index === 0 && msg.role === 'model'))
        .map(msg => ({
          role: msg.role,
          parts: [{ text: msg.text }]
      }));

      const stream = await generateContentStreamWithSearch(history, userInput);
      
      setMessages(prev => [...prev, { role: 'model', text: '', sources: [] }]);
      
      let fullResponse = '';
      let sources: GroundingChunk[] | undefined = undefined;

      for await (const chunk of stream) {
        const chunkText = chunk.text;
        fullResponse += chunkText;
        
        const groundingMetadata = chunk.candidates?.[0]?.groundingMetadata;
        if (groundingMetadata?.groundingChunks && !sources) {
            sources = groundingMetadata.groundingChunks as GroundingChunk[];
        }

        setMessages(prev => {
            const newMessages = [...prev];
            const lastMessage = newMessages[newMessages.length - 1];
            if (lastMessage) {
              lastMessage.text = fullResponse;
              if(sources) {
                lastMessage.sources = sources;
              }
            }
            return newMessages;
        });
      }
    } catch (error) {
      console.error('Error sending message to Gemini:', error);
      const errorMessage: Message = {
        role: 'model',
        text: 'Sorry, I encountered an error. Please try again.',
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToChat = () => setCurrentPage('chat');

  if (currentPage === 'about') {
    return <About onBack={handleBackToChat} />;
  }
  if (currentPage === 'contact') {
    return <Contact onBack={handleBackToChat} />;
  }
  if (currentPage === 'privacy') {
    return <PrivacyPolicy onBack={handleBackToChat} />;
  }

  return (
    <div className="flex flex-col h-screen w-full bg-transparent font-sans text-white">
      <div className="flex flex-col h-full w-full">
        <header className="border-b border-cyan-300/20 p-4 text-center flex-shrink-0">
          <h1 className="text-3xl font-orbitron font-bold text-cyan-300" style={{ textShadow: '0 0 10px rgba(0,246,255,0.7)' }}>
            NexziCore
          </h1>
          <p className="text-xs text-cyan-300/60 -mt-1">
            Your Versatile AI Partner
          </p>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          <div className="flex flex-col space-y-4 max-w-7xl mx-auto w-full">
            {messages.map((msg, index) => (
              <ChatBubble key={index} message={msg} />
            ))}
            {isLoading && messages[messages.length-1].role === 'user' && (
               <ChatBubble message={{role: 'model', text: ''}} isLoading={true} />
            )}
          </div>
          <div ref={messagesEndRef} />
        </main>

        <footer className="p-4 border-t border-cyan-300/20 flex-shrink-0 bg-black/30 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto">
            <MessageInput onSendMessage={handleSendMessage} isLoading={isLoading} />
            <div className="text-center mt-4 text-xs text-cyan-300/50 space-x-4">
                <button onClick={() => setCurrentPage('about')} className="hover:text-cyan-300 transition-colors">About Us</button>
                <span className="opacity-50">|</span>
                <button onClick={() => setCurrentPage('contact')} className="hover:text-cyan-300 transition-colors">Contact Us</button>
                <span className="opacity-50">|</span>
                <button onClick={() => setCurrentPage('privacy')} className="hover:text-cyan-300 transition-colors">Privacy Policy</button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
