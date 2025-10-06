import React from 'react';

interface PageWrapperProps {
  title: string;
  onBack: () => void;
  children: React.ReactNode;
}

const PageWrapper: React.FC<PageWrapperProps> = ({ title, onBack, children }) => {
  return (
    <div className="flex flex-col h-screen w-full text-white font-sans p-4 md:p-6 animate-fadeIn">
      <header className="text-center flex-shrink-0 mb-8">
        <h1 className="text-3xl font-orbitron font-bold text-cyan-300" style={{ textShadow: '0 0 10px rgba(0,246,255,0.7)' }}>
          {title}
        </h1>
      </header>
      <main className="flex-1 overflow-y-auto max-w-4xl mx-auto w-full bg-black/20 border border-cyan-300/20 rounded-lg p-6 backdrop-blur-sm">
        <div className="prose prose-invert prose-lg text-cyan-100/90 leading-relaxed space-y-4">
            {children}
        </div>
      </main>
      <footer className="text-center mt-8 flex-shrink-0">
         <button
            onClick={onBack}
            className="bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 text-cyan-300 font-bold py-2 px-6 rounded-full transition-all duration-300"
        >
            &larr; Back to NexziCore
        </button>
      </footer>
    </div>
  );
};

export default PageWrapper;
