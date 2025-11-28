'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > window.innerHeight - 100);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Check authentication status
    useEffect(() => {
        checkAuth();

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setIsLoggedIn(!!session);
        });

        return () => subscription.unsubscribe();
    }, []);

    async function checkAuth() {
        const { data: { session } } = await supabase.auth.getSession();
        setIsLoggedIn(!!session);
    }

    const isActive = (path) => pathname === path;

    const handleNavClick = () => {
        setMenuOpen(false);
    };

    return (
        <>
            <nav
                className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black shadow-lg' : 'bg-transparent'
                    }`}
            >
                <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-0">
                    {/* Desktop Layout - 3 Column Grid */}
                    <div className="hidden md:grid md:grid-cols-3 md:items-center h-24">

                        {/* Left: Location */}
                        <div className="text-[#CECECE] text-sm uppercase font-bold">
                            [Toronto, ON]
                        </div>

                        {/* Center: Logo + Tagline - Always Centered */}
                        <div className="flex flex-col items-center justify-center">
                            <Link href="/">
                                <div className="flex items-center gap-3">
                                    <h1 className="font-oswald font-bold text-white text-2xl tracking-wide">
                                        DYLAN REYMER
                                    </h1>
                                    <span className="text-[#CECECE] text-xl">|</span>
                                    <h2 className="font-oswald font-light text-[#CECECE] text-2xl tracking-wide">
                                        FILM EDITOR
                                    </h2>
                                </div>
                            </Link>
                            <p className="text-[#CECECE] text-xs mt-1 tracking-wider">
                                Every Frame, A Feeling.
                            </p>
                        </div>

                        {/* Right: Nav Links */}
                        <div className="flex items-center justify-end gap-8">
                            <Link
                                href="/"
                                className={`text-sm transition-colors duration-300 ${isActive('/') ? 'text-white' : 'text-[#CECECE] hover:text-white'
                                    }`}
                            >
                                Works
                            </Link>
                            <Link
                                href="/story"
                                className={`text-sm transition-colors duration-300 ${isActive('/story') ? 'text-white' : 'text-[#CECECE] hover:text-white'
                                    }`}
                            >
                                Story
                            </Link>
                            {isLoggedIn && (
                                <Link
                                    href="/admin/dashboard"
                                    className={`text-sm transition-colors duration-300 ${isActive('/admin/dashboard') ? 'text-white' : 'text-[#CECECE] hover:text-white'
                                        }`}
                                >
                                    Dashboard
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Mobile Layout - Absolute Positioning */}
                    <div className="md:hidden relative h-20 flex items-center justify-center">
                        {/* Center: Logo (Absolutely Centered) */}
                        <div className="absolute left-1/2 transform -translate-x-1/2">
                            <Link href="/">
                                <div className="flex items-center gap-2">
                                    <h1 className="font-oswald font-bold text-white text-lg tracking-wide">
                                        DYLAN REYMER
                                    </h1>
                                    <span className="text-[#CECECE] text-lg">|</span>
                                    <h2 className="font-oswald font-light text-[#CECECE] text-lg tracking-wide">
                                        FILM EDITOR
                                    </h2>
                                </div>
                            </Link>
                        </div>

                        {/* Right: Mobile Menu Button (Absolute Right) */}
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="absolute right-0 text-white p-2 z-50"
                        >
                            <div className="w-6 h-6 flex flex-col justify-center items-center relative">
                                <span
                                    className={`absolute h-0.5 w-6 bg-white transition-all duration-300 origin-center ${menuOpen ? 'rotate-45' : '-translate-y-1.5'}`}
                                />
                                <span
                                    className={`absolute h-0.5 w-6 bg-white transition-all duration-300 origin-center ${menuOpen ? '-rotate-45' : 'translate-y-1.5'}`}
                                />
                            </div>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Sidebar Menu */}
            <div
                className={`fixed top-0 right-0 h-full w-64 bg-black z-40 transform transition-transform duration-300 ease-in-out md:hidden ${menuOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <div className="flex flex-col items-start justify-center h-full px-8 space-y-8">
                    <Link
                        href="/"
                        onClick={handleNavClick}
                        className={`text-2xl transition-colors duration-300 ${isActive('/') ? 'text-white' : 'text-[#CECECE]'
                            }`}
                    >
                        Works
                    </Link>
                    <Link
                        href="/story"
                        onClick={handleNavClick}
                        className={`text-2xl transition-colors duration-300 ${isActive('/story') ? 'text-white' : 'text-[#CECECE]'
                            }`}
                    >
                        Story
                    </Link>
                    {isLoggedIn && (
                        <Link
                            href="/admin/dashboard"
                            onClick={handleNavClick}
                            className={`text-2xl transition-colors duration-300 ${isActive('/admin/dashboard') ? 'text-white' : 'text-[#CECECE]'
                                }`}
                        >
                            Dashboard
                        </Link>
                    )}
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {menuOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-30 md:hidden"
                    onClick={() => setMenuOpen(false)}
                />
            )}
        </>
    );
}