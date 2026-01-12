import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export const Header: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <img
                            src="/MyHostelBook Horizontal.png"
                            alt="MyHostelBook"
                            className="h-12 w-auto object-contain"
                        />
                    </Link>

                    {/* Main Action Button */}
                    <div className="flex items-center">
                        <a
                            href="https://app.myhostelbook.com"
                            className="bg-brand-primary hover:bg-brand-dark text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg shadow-brand-primary/20 hover:shadow-brand-primary/40 block"
                        >
                            Get Started
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
};
