import React, { useState } from 'react';
import PageWrapper from '../PageWrapper';

interface ContactProps {
  onBack: () => void;
}

const Contact: React.FC<ContactProps> = ({ onBack }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would handle form submission here
    // (e.g., send data to an API endpoint).
    // For this example, we'll just simulate a successful submission.
    if (name && email && message) {
      setIsSubmitted(true);
    }
  };

  return (
    <PageWrapper title="Contact Us" onBack={onBack}>
      {isSubmitted ? (
        <div className="text-center">
          <h2 className="text-2xl font-bold text-cyan-200 mb-4">Thank you!</h2>
          <p>Your message has been sent. We'll get back to you as soon as possible.</p>
        </div>
      ) : (
        <>
          <p className="!mb-8">
            Have a question, feedback, or a collaboration idea? Drop a message below.
          </p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-cyan-200/80 mb-2">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-black/30 border border-cyan-300/30 rounded-md py-2 px-4 text-white placeholder-cyan-300/40 focus:outline-none focus:ring-2 focus:ring-cyan-300/50 transition duration-200"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-cyan-200/80 mb-2">
                Your Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-black/30 border border-cyan-300/30 rounded-md py-2 px-4 text-white placeholder-cyan-300/40 focus:outline-none focus:ring-2 focus:ring-cyan-300/50 transition duration-200"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-cyan-200/80 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="w-full bg-black/30 border border-cyan-300/30 rounded-md py-2 px-4 text-white placeholder-cyan-300/40 focus:outline-none focus:ring-2 focus:ring-cyan-300/50 transition duration-200"
              ></textarea>
            </div>
            <div>
              <button
                type="submit"
                className="w-full bg-cyan-500/20 border border-cyan-500/30 hover:bg-cyan-500/30 text-cyan-200 font-bold py-3 px-6 rounded-md transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!name || !email || !message}
              >
                Send Message
              </button>
            </div>
          </form>
        </>
      )}
    </PageWrapper>
  );
};

export default Contact;
