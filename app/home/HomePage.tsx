'use client'

import { useState } from "react";
import {
    FaHeart,
    FaUsers,
    FaShieldAlt,
    FaArrowRight,
    FaQrcode,
    FaShareAlt,
    FaCreditCard,
    FaBars,
    FaTimes,
} from "react-icons/fa";

export default function HomePage() {
    const [email, setEmail] = useState("");
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
            {/* Navigation */}
            <nav className="bg-white/10 backdrop-blur-md border-b border-white/20 fixed w-full z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-4">
                        {/* Logo */}
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg flex items-center justify-center">
                                <FaHeart className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-2xl font-bold text-white">Sonda</span>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center space-x-6">
                            <a
                                href="#how-it-works"
                                className="text-white/80 hover:text-white transition-colors"
                            >
                                How it Works
                            </a>
                            <a
                                href="#pricing"
                                className="text-white/80 hover:text-white transition-colors"
                            >
                                Pricing
                            </a>
                            <a
                                href="/login"
                                className="text-white/80 hover:text-white transition-colors"
                            >
                                Login
                            </a>
                            <a
                                href="/signup"
                                className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all"
                            >
                                Get Started
                            </a>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="md:hidden text-white focus:outline-none"
                        >
                            {menuOpen ? (
                                <FaTimes className="w-6 h-6" />
                            ) : (
                                <FaBars className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div className="md:hidden bg-white/10 backdrop-blur-md border-t border-white/20 px-4 py-6 space-y-4">
                        <a
                            href="#how-it-works"
                            className="block text-white/80 hover:text-white"
                            onClick={() => setMenuOpen(false)}
                        >
                            How it Works
                        </a>
                        <a
                            href="#pricing"
                            className="block text-white/80 hover:text-white"
                            onClick={() => setMenuOpen(false)}
                        >
                            Pricing
                        </a>
                        <a
                            href="/login"
                            className="block text-white/80 hover:text-white"
                            onClick={() => setMenuOpen(false)}
                        >
                            Login
                        </a>
                        <a
                            href="/signup"
                            className="block bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-full hover:shadow-lg text-center"
                            onClick={() => setMenuOpen(false)}
                        >
                            Get Started
                        </a>
                    </div>
                )}
            </nav>

            {/* Hero Section */}
            <section className="relative overflow-hidden pt-32 pb-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
                            Turn Your Social Media
                            <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent block">
                                Into Funding Success
                            </span>
                        </h1>
                        <p className="text-xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed">
                            Create campaigns, share with your audience, and collect funds
                            seamlessly. Perfect for creators, influencers, and anyone looking
                            to raise money through social media.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                            <a
                                href="/signup"
                                className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center"
                            >
                                Start Your Campaign
                                <FaArrowRight className="ml-2 w-5 h-5" />
                            </a>
                            <a
                                href="#demo"
                                className="bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/20 transition-all flex items-center justify-center"
                            >
                                Watch Demo
                            </a>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                                <div className="text-3xl font-bold text-white mb-2">UGX50M+</div>
                                <div className="text-white/80">Funds Raised</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                                <div className="text-3xl font-bold text-white mb-2">10K+</div>
                                <div className="text-white/80">Active Campaigns</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                                <div className="text-3xl font-bold text-white mb-2">98%</div>
                                <div className="text-white/80">Success Rate</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How it Works */}
            <section id="how-it-works" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            How Sonda Works
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Three simple steps to start collecting funds from your social
                            media audience
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="text-center group">
                            <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                                <FaUsers className="w-10 h-10 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                1. Create Account
                            </h3>
                            <p className="text-gray-600">
                                Sign up in seconds and set up your profile. Tell your audience
                                what you're raising funds for.
                            </p>
                        </div>

                        <div className="text-center group">
                            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                                <FaQrcode className="w-10 h-10 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                2. Get Your Link
                            </h3>
                            <p className="text-gray-600">
                                Receive a custom URL and QR code to share across all your social
                                media platforms.
                            </p>
                        </div>

                        <div className="text-center group">
                            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                                <FaCreditCard className="w-10 h-10 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                3. Collect Payments
                            </h3>
                            <p className="text-gray-600">
                                Your supporters can donate instantly using cards, bank
                                transfers, or mobile money.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            Why Choose Sonda?
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                            <FaShareAlt className="w-12 h-12 text-purple-500 mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Social Media Ready
                            </h3>
                            <p className="text-gray-600">
                                Optimized for Instagram, Twitter, TikTok, and all major
                                platforms
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                            <FaShieldAlt className="w-12 h-12 text-purple-500 mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Secure Payments
                            </h3>
                            <p className="text-gray-600">
                                Bank-grade security powered by Flutterwave payment processing
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                            <FaQrcode className="w-12 h-12 text-purple-500 mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                QR Code Support
                            </h3>
                            <p className="text-gray-600">
                                Generate QR codes for offline events and in-person fundraising
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
                <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-white mb-8">
                        Ready to Start Fundraising?
                    </h2>
                    <p className="text-xl text-white/90 mb-12">
                        Join thousands of creators already using Sonda to turn their social
                        media into income
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 px-6 py-4 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-white/30"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <button className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                            Get Started
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-8 md:py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                        {/* Logo and Contact */}
                        <div className="col-span-1 md:col-span-2">
                            <div className="flex items-center space-x-2 mb-4">
                                <div className="w-8 h-8 bg-gradient-to-r from-yellow-500 to-green-500 rounded-lg flex items-center justify-center">
                                    <FaHeart className="w-5 h-5 text-white" />
                                </div>
                                <span className="text-2xl font-bold">Sonda</span>
                            </div>
                            <p className="text-gray-400 mb-4 max-w-md">
                                Turn your social media into funding success. Create campaigns,
                                share with your audience, and collect funds seamlessly.
                            </p>
                            <div className="space-y-2">
                                <p className="text-gray-400">
                                    <span className="font-semibold">Phone:</span>{" "}
                                    <a
                                        href="tel:+256774542872"
                                        className="text-yellow-400 hover:text-yellow-300"
                                    >
                                        +256 774 542 872
                                    </a>
                                </p>
                                <p className="text-gray-400">
                                    <span className="font-semibold">Email:</span>{" "}
                                    <a
                                        href="mailto:kimerafarouk@nwt.ug"
                                        className="text-yellow-400 hover:text-yellow-300"
                                    >
                                        kimerafarouk@nwt.ug
                                    </a>
                                </p>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                            <div className="space-y-2">
                                <a
                                    href="/how-it-works"
                                    className="block text-gray-400 hover:text-white transition-colors"
                                >
                                    How it Works
                                </a>
                                <a
                                    href="/pricing"
                                    className="block text-gray-400 hover:text-white transition-colors"
                                >
                                    Pricing
                                </a>
                                <a
                                    href="/about"
                                    className="block text-gray-400 hover:text-white transition-colors"
                                >
                                    About Us
                                </a>
                                <a
                                    href="/contact"
                                    className="block text-gray-400 hover:text-white transition-colors"
                                >
                                    Contact
                                </a>
                            </div>
                        </div>

                        {/* Legal */}
                        <div>
                            <h3 className="text-lg font-semibold mb-4">Legal</h3>
                            <div className="space-y-2">
                                <a
                                    href="/privacy"
                                    className="block text-gray-400 hover:text-white transition-colors"
                                >
                                    Privacy Policy
                                </a>
                                <a
                                    href="/terms"
                                    className="block text-gray-400 hover:text-white transition-colors"
                                >
                                    Terms of Service
                                </a>
                                <a
                                    href="/support"
                                    className="block text-gray-400 hover:text-white transition-colors"
                                >
                                    Support
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="text-center text-gray-400 pt-8 border-t border-gray-800">
                        © 2025 Sonda. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
}
