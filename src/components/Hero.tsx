
import React from 'react';
// import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-b from-blue-50/50 to-white">

            {/* Background Decor */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-brand-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-sky-500/5 rounded-full blur-3xl" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Content */}
                    <div className="flex-1 text-center lg:text-left">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-dark text-xs font-bold mb-6">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
                                </span>
                                Now Live for Everyone
                            </div>

                            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-[1.15] mb-6">
                                Manage Your Hostel <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-blue-600">Like a Pro</span>
                            </h1>

                            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                                Streamline rent collection, tenant management, and expense tracking in one beautiful, easy-to-use app.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-10">
                                <a href="https://app.myhostelbook.com" className="w-full sm:w-auto px-8 py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-all flex items-center justify-center gap-2 group shadow-xl shadow-gray-900/10">
                                    Start for Free
                                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Visual / Mockup */}
                    <div className="flex-1 w-full max-w-lg lg:max-w-none flex justify-center lg:justify-end">
                        <div
                            className="relative w-full"
                        >
                            <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden aspect-[4/3]">
                                <div className="absolute top-0 left-0 w-full h-12 bg-gray-50 border-b border-gray-100 flex items-center px-4 gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-400" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                                    <div className="w-3 h-3 rounded-full bg-green-400" />
                                </div>
                                <div className="p-6 mt-12 grid grid-cols-2 gap-4">
                                    {/* Revenue Card */}
                                    <div className="col-span-2 p-4 bg-blue-50/50 rounded-xl border border-blue-100 flex items-center justify-between">
                                        <div>
                                            <p className="text-sm text-gray-500 mb-1">Total Revenue</p>
                                            <p className="text-2xl font-bold text-gray-900">₹1,24,000</p>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-emerald-600 text-sm font-bold bg-emerald-50 px-2 py-1 rounded-lg inline-block">+12%</div>
                                        </div>
                                    </div>

                                    {/* Occupancy Mini-Card */}
                                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex flex-col justify-center items-center">
                                        <div className="w-16 h-16 rounded-full border-4 border-blue-500 border-t-blue-200 flex items-center justify-center mb-2">
                                            <span className="font-bold text-gray-900">92%</span>
                                        </div>
                                        <p className="text-xs text-gray-500 font-medium">Occupancy</p>
                                    </div>

                                    {/* Recent Activity Mini-Card */}
                                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                                        <p className="text-xs text-gray-500 font-medium mb-3">Recent Activity</p>
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center text-[10px] text-purple-600 font-bold">R</div>
                                                <div className="h-2 w-16 bg-gray-200 rounded"></div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center text-[10px] text-orange-600 font-bold">S</div>
                                                <div className="h-2 w-12 bg-gray-200 rounded"></div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-[10px] text-green-600 font-bold">A</div>
                                                <div className="h-2 w-20 bg-gray-200 rounded"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Element 1 - Rent */}
                            <div
                                className="absolute bottom-6 -left-2 sm:-left-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100 flex items-center gap-3 animate-bounce shadow-blue-900/5"
                                style={{ animationDuration: '3s' }}
                            >
                                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">₹</div>
                                <div>
                                    <p className="text-xs text-gray-500">Rent Received</p>
                                    <p className="font-bold text-gray-900">+ ₹8,500</p>
                                </div>
                            </div>

                            {/* Floating Element 2 - New Tenant */}
                            <div
                                className="absolute top-20 -right-2 sm:-right-8 bg-white p-3 rounded-xl shadow-xl border border-gray-100 flex items-center gap-3 animate-pulse shadow-blue-900/5 hidden sm:flex"
                            >
                                <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-xs font-bold">✓</div>
                                <div>
                                    <p className="text-xs font-bold text-gray-900">New Tenant</p>
                                    <p className="text-[10px] text-gray-500">Room 302 Assigned</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};
