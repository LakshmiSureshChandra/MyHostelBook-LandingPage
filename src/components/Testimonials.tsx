import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
    {
        name: "Rajesh Kumar",
        role: "PG Owner",
        content: "Managing the daily mess menu used to be chaos. Now I can update the breakfast, lunch, and dinner menu instantly and supervisors see it on their app.",
        rating: 5
    },
    {
        name: "Sneha Reddy",
        role: "Hostel Supervisor",
        content: "Tracking monthly revenue is so simple now. The financial reports give me a clear picture of my earnings and pending rents.",
        rating: 5
    },
    {
        name: "Amit Patel",
        role: "Co-living Space Owner",
        content: "Adding tenants and assigning rooms is seamless. It keeps all my tenant documents and payment history perfectly organized.",
        rating: 4
    }
];

export const Testimonials: React.FC = () => {
    return (
        <section id="testimonials" className="py-24 bg-gray-50">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">Trusted by Hostel Owners</h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} className={`${i < t.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                                ))}
                            </div>
                            <p className="text-gray-600 mb-6 leading-relaxed">"{t.content}"</p>
                            <div>
                                <p className="font-bold text-gray-900">{t.name}</p>
                                <p className="text-sm text-gray-500">{t.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
