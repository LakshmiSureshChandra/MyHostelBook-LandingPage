import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 text-white pt-20 pb-10">
            <div className="container mx-auto px-6">

                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-2">
                        <Link to="/" className="flex items-center gap-2 mb-6">
                            <span className="text-xl font-bold">MyHostelBook</span>
                        </Link>
                        <p className="text-gray-400 max-w-sm mb-6">
                            The smartest way to manage PG/Hostels. Automate your operations and focus on growing your business.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 text-lg">Product</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li><a href="#features" className="hover:text-brand-primary transition-colors">Features</a></li>
                            <li><a href="https://app.myhostelbook.com" className="hover:text-brand-primary transition-colors">Login</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 text-lg">Legal</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li><a href="/privacy" className="hover:text-brand-primary transition-colors">Privacy Policy</a></li>
                            <li><a href="/terms" className="hover:text-brand-primary transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 text-lg">Created By</h4>
                        <a href="https://lavincreatives.lavin.in" target="_blank" rel="noopener noreferrer" className="bg-white/5 p-4 rounded-xl block hover:bg-white/10 transition-all border border-white/10 group">
                            <p className="text-gray-400 text-sm mb-1 group-hover:text-brand-primary">A Product of</p>
                            <p className="text-xl font-bold text-white">LavinCreatives</p>
                        </a>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} MyHostelBook. All rights reserved.
                    </p>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                        <span>Made with</span>
                        <Heart size={14} className="text-red-500 fill-red-500" />
                        <span>in India</span>
                    </div>
                </div>

            </div>
        </footer>
    );
};
