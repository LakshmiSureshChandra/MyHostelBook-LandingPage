import React from 'react';
import { Users, CreditCard, FileText, PieChart, ShieldCheck } from 'lucide-react';

const features = [
    {
        icon: <Users className="text-blue-500" size={24} />,
        title: 'Tenant Management',
        description: 'Add tenants, track documents, and manage room allocations effortlessly.',
        color: 'bg-blue-50',
    },
    {
        icon: <CreditCard className="text-blue-600" size={24} />,
        title: 'Automated Rent',
        description: 'Rent is calculated automatically based on billing cycles. No manual math needed.',
        color: 'bg-blue-50',
    },
    {
        icon: <FileText className="text-purple-500" size={24} />,
        title: 'Expense Tracking',
        description: 'Log daily expenses, upload bills, and categorize spending.',
        color: 'bg-purple-50',
    },
    {
        icon: <PieChart className="text-orange-500" size={24} />,
        title: 'Smart Reports',
        description: 'Visualize income, expenses, and occupancy with beautiful charts.',
        color: 'bg-orange-50',
    },
    {
        icon: <ShieldCheck className="text-sky-500" size={24} />,
        title: 'Secure & Reliable',
        description: 'Role-based access for Owners and Supervisors ensures data safety.',
        color: 'bg-sky-50',
    },
];

export const Features: React.FC = () => {
    return (
        <section id="features" className="py-24 bg-white">
            <div className="container mx-auto px-6">

                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything You Need to Run Your Hostel</h2>
                    <p className="text-gray-600">Stop using spreadsheets and notebooks. MyHostelBook provides a complete digital solution for modern hostel management.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            className="p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-6`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};
