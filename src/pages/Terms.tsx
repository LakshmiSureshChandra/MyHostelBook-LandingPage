import React from 'react';

export const Terms: React.FC = () => {
    return (
        <div className="container mx-auto px-6 py-24">
            <h1 className="text-3xl font-bold mb-8">Terms of Service</h1>
            <div className="prose max-w-none text-gray-600">
                <p className="mb-4">Last Updated: {new Date().toLocaleDateString()}</p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">1. Acceptance of Terms</h2>
                <p>By accessing and using MyHostelBook, you agree to be bound by these Terms of Service.</p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">2. User Account</h2>
                <p>You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.</p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">3. Service Usage</h2>
                <p>You agree to use the service only for lawful purposes related to hostel management.</p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">4. Termination</h2>
                <p>We reserve the right to terminate or suspend access to our service immediately, without prior notice, for conduct that we believe violates these Terms.</p>
            </div>
        </div>
    );
};
