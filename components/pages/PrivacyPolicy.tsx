import React from 'react';
import PageWrapper from '../PageWrapper';

interface PrivacyPolicyProps {
  onBack: () => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBack }) => {
    const today = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
  return (
    <PageWrapper title="Privacy Policy" onBack={onBack}>
        <p><strong>Last Updated: {today}</strong></p>
        <p>
            Your privacy is important to us. This Privacy Policy explains how NexziCore handles information.
        </p>
        <h3>Information We Collect</h3>
        <p>
            NexziCore processes your chat history on a per-session basis to maintain context during your conversation. We do not store your conversations permanently or link them to any personal identifiers. All interactions are processed in real-time and are not used for any purpose other than providing a response to your query.
        </p>
        <h3>Web Search</h3>
        <p>
            When you ask a question that requires current information, NexziCore utilizes Google Search. The search queries are anonymized and do not contain any personal information.
        </p>
        <h3>Third-Party Services</h3>
        <p>
            This application is powered by the Google Gemini API. Your conversations are subject to Google's Privacy Policy. We do not share your data with any other third parties.
        </p>
        <h3>Changes to This Policy</h3>
        <p>
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.
        </p>
    </PageWrapper>
  );
};

export default PrivacyPolicy;
