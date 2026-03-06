import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Coffee, ShieldCheck, Zap, BarChart3, Smartphone, Laptop } from 'lucide-react';

export const LandingPage: React.FC = () => {
    const { loginWithGoogle, isLoading } = useAuth();

    return (
        <div className="min-h-screen bg-cafe-900 font-sans text-cafe-text selection:bg-cafe-accent selection:text-white pb-20">
            {/* Navbar */}
            <nav className="border-b border-cafe-800 bg-cafe-900/80 backdrop-blur-md sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cafe-accent to-amber-600 flex items-center justify-center shadow-lg shadow-amber-900/20">
                            <Coffee className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-2xl font-serif font-bold text-white tracking-wide">Lumière</span>
                    </div>
                    <div>
                        <button
                            onClick={loginWithGoogle}
                            disabled={isLoading}
                            className="px-6 py-2.5 bg-cafe-accent text-white font-bold rounded-lg hover:bg-cafe-accentHover transition-colors shadow-lg shadow-amber-900/20"
                        >
                            {isLoading ? 'Loading...' : 'Partner Sign In'}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-24 pb-16 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-cafe-accent/10 to-transparent pointer-events-none" />
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight mb-6">
                        The Operating System for <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-cafe-accent to-amber-500">Modern Cafés</span>
                    </h1>
                    <p className="text-xl text-cafe-muted max-w-2xl mx-auto mb-10 leading-relaxed">
                        Elevate your dining experience with our all-in-one POS, QR Menu, and Restaurant Management platform engineered for growth.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button
                            onClick={loginWithGoogle}
                            className="px-8 py-4 bg-cafe-accent text-white font-bold rounded-xl hover:bg-cafe-accentHover transition-all hover:scale-105 shadow-xl shadow-amber-900/30 w-full sm:w-auto text-lg flex items-center justify-center gap-2"
                        >
                            <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5 bg-white rounded-full p-0.5" />
                            Continue with Google
                        </button>
                    </div>
                </div>
            </section>

            {/* Features Preview */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-serif font-bold text-white mb-4">Everything You Need to Scale</h2>
                    <div className="w-20 h-1 bg-cafe-accent mx-auto rounded-full" />
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={<Smartphone className="w-6 h-6 text-cafe-accent" />}
                        title="QR Table Ordering"
                        description="Let customers order and pay directly from their phones. Reduce wait times and increase table turnover."
                    />
                    <FeatureCard
                        icon={<Laptop className="w-6 h-6 text-cafe-accent" />}
                        title="Powerful POS System"
                        description="Lightning fast point-of-sale interface designed for high-volume walk-in traffic and seamless kitchen routing."
                    />
                    <FeatureCard
                        icon={<BarChart3 className="w-6 h-6 text-cafe-accent" />}
                        title="Real-Time Analytics"
                        description="Make data-driven decisions with live revenue tracking, popular item analysis, and staff performance metrics."
                    />
                </div>
            </section>

            {/* Subscription Plans */}
            <section className="max-w-7xl mx-auto px-6 py-20 bg-cafe-800/30 rounded-3xl border border-cafe-800">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-serif font-bold text-white mb-4">Choose Your Path</h2>
                    <p className="text-cafe-muted">Flexible plans tailored to your operational volume.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Basic */}
                    <div className="bg-cafe-900 rounded-2xl border border-cafe-700 p-8 flex flex-col hover:border-cafe-600 transition-colors">
                        <h3 className="text-2xl font-bold text-white mb-2">Basic</h3>
                        <p className="text-cafe-muted text-sm mb-6 pb-6 border-b border-cafe-700">Perfect for small kiosks and single-location startups.</p>
                        <ul className="space-y-4 mb-8 flex-1">
                            <li className="flex items-start gap-3 text-gray-300">
                                <Zap className="w-5 h-5 text-cafe-accent shrink-0" /> Point of Sale (POS)
                            </li>
                            <li className="flex items-start gap-3 text-gray-300">
                                <Zap className="w-5 h-5 text-cafe-accent shrink-0" /> Standard Menu Management
                            </li>
                            <li className="flex items-start gap-3 text-gray-300">
                                <Zap className="w-5 h-5 text-cafe-accent shrink-0" /> Up to 10 Tables
                            </li>
                        </ul>
                    </div>

                    {/* Pro */}
                    <div className="bg-cafe-800 rounded-2xl border-2 border-cafe-accent p-8 flex flex-col relative transform md:-translate-y-4 shadow-2xl shadow-amber-900/20">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-cafe-accent text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                            Most Popular
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">Pro</h3>
                        <p className="text-cafe-muted text-sm mb-6 pb-6 border-b border-cafe-700">For established cafes looking to modernize the dining room.</p>
                        <ul className="space-y-4 mb-8 flex-1">
                            <li className="flex items-start gap-3 text-white">
                                <ShieldCheck className="w-5 h-5 text-cafe-accent shrink-0" /> Everything in Basic
                            </li>
                            <li className="flex items-start gap-3 text-white">
                                <ShieldCheck className="w-5 h-5 text-cafe-accent shrink-0" /> QR Code Digital Menu
                            </li>
                            <li className="flex items-start gap-3 text-white">
                                <ShieldCheck className="w-5 h-5 text-cafe-accent shrink-0" /> Table-side Customer Ordering
                            </li>
                            <li className="flex items-start gap-3 text-white">
                                <ShieldCheck className="w-5 h-5 text-cafe-accent shrink-0" /> Unlimited Tables
                            </li>
                        </ul>
                    </div>

                    {/* Enterprise */}
                    <div className="bg-cafe-900 rounded-2xl border border-cafe-700 p-8 flex flex-col hover:border-cafe-600 transition-colors">
                        <h3 className="text-2xl font-bold text-white mb-2">Enterprise</h3>
                        <p className="text-cafe-muted text-sm mb-6 pb-6 border-b border-cafe-700">Advanced tools for multi-location heavy hitters.</p>
                        <ul className="space-y-4 mb-8 flex-1">
                            <li className="flex items-start gap-3 text-gray-300">
                                <Zap className="w-5 h-5 text-cafe-accent shrink-0" /> Everything in Pro
                            </li>
                            <li className="flex items-start gap-3 text-gray-300">
                                <Zap className="w-5 h-5 text-cafe-accent shrink-0" /> Advanced Revenue Analytics
                            </li>
                            <li className="flex items-start gap-3 text-gray-300">
                                <Zap className="w-5 h-5 text-cafe-accent shrink-0" /> Dedicated Account Manager
                            </li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
    <div className="bg-cafe-800/50 rounded-2xl p-8 border border-cafe-800 hover:border-cafe-700 transition-colors">
        <div className="w-12 h-12 bg-cafe-900 rounded-xl flex items-center justify-center mb-6 shadow-md border border-cafe-700/50">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
        <p className="text-cafe-muted leading-relaxed">{description}</p>
    </div>
);
