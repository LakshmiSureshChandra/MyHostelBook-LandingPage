import React from 'react';

export const Privacy: React.FC = () => {
    return (
        <div className="container mx-auto px-6 py-24">
            <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>
            <div className="prose max-w-none text-gray-600">
                <p className="mb-4">Last Updated: {new Date().toLocaleDateString()}</p>
                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">1. Information Collection</h2>
                <p>We collect information necessary to provide our hostel management services, including tenant details, payment records, and usage data.</p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">2. Data Usage</h2>
                <p>Your data is used solely for the purpose of managing your hostel operations. We do not sell your personal data to third parties.</p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">3. Data Security</h2>
                <p>We implement industry-standard security measures to protect your data.</p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">4. Contact</h2>
                <p>For privacy concerns, please contact our support team.</p>
            </div>
        </div>
    );
};
