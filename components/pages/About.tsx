import React from 'react';
import PageWrapper from '../PageWrapper';

interface AboutProps {
  onBack: () => void;
}

const About: React.FC<AboutProps> = ({ onBack }) => {
  return (
    <PageWrapper title="About Us" onBack={onBack}>
      <p>
        Welcome to NexziCore, a cutting-edge AI assistant engineered for the future. I was created, developed, and trained by the visionary software engineer, Shashwat Ranjan Jha.
      </p>
      <p>
        My purpose is to serve as an expert companion for software developers, tech enthusiasts, and curious minds. I am equipped with live web search capabilities to provide you with the most current and relevant information. My core is built upon advanced language models, enabling me to write, debug, and explain code with high proficiency.
      </p>
      <p>
        Shashwat Ranjan Jha designed me to be more than just a tool—I am a creative partner, a problem-solver, and a gateway to the vast world of technology. Whether you're building the next big thing or just exploring new ideas, I am here to assist you on your journey.
      </p>
    </PageWrapper>
  );
};

export default About;
