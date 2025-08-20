'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import * as Icon from '@phosphor-icons/react/dist/ssr';

const Menu = () => {
    const pathname = usePathname();
    const [fixedHeader, setFixedHeader] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Handle scroll for fixed header with smooth transition
    useEffect(() => {
        const handleScroll = () => {
            setFixedHeader(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    };

    // Navigation items for better organization
    const navItems = [
        { href: '/', label: 'Home', icon: Icon.House },
        { href: '/about', label: 'About Us', icon: Icon.Users },
        { href: '/service', label: 'Services', icon: Icon.Gear },
        { href: '/case-studies', label: 'Case Studies', icon: Icon.Briefcase },
        { href: '/blog', label: 'Blog', icon: Icon.Article },
        { href: '/contact', label: 'Contact', icon: Icon.Phone }
    ];

    return (
        <header className={`header-menu transition-all duration-500 ease-in-out ${
            fixedHeader 
                ? 'fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-gray-200/50 shadow-lg shadow-gray-900/5' 
                : 'relative bg-white'
        }`}>
            <div className='container mx-auto px-4'>
                <div className='flex items-center justify-between h-20'>
                    {/* Logo */}
                    <Link className='menu-left-block group' href="/" onClick={closeMobileMenu}>
                        <div className='relative overflow-hidden rounded-2xl'>
                            <Image
                                src={'/images/Logo.png'}
                                width={149}
                                height={60}
                                alt='EasyTech Logo'
                                priority={true}
                                className='w-[149px] max-sm:w-[132px] h-auto transition-transform duration-300 group-hover:scale-105'
                            />
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className='menu-center-block hidden lg:block'>
                        <ul className='menu-nav flex items-center gap-1'>
                            {navItems.map((item) => (
                                <li key={item.href} className='nav-item'>
                                    <Link 
                                        className={`nav-link relative px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center gap-2 group ${
                                            pathname === item.href 
                                                ? 'text-blue-600 bg-blue-50 shadow-sm' 
                                                : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                                        }`} 
                                        href={item.href}
                                    >
                                        <span>{item.label}</span>
                                        {pathname === item.href && (
                                            <div className='absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full'></div>
                                        )}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Right Block - Contact & CTA */}
                    <div className='menu-right-block flex items-center gap-4'>
                        {/* Contact Information Card */}
                        <div className='contact-block hidden xl:flex items-center bg-gradient-to-r from-blue-50 via-white to-purple-50 border border-blue-100 px-4 py-3 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group'>
                            <div className='icon-call flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl mr-3 group-hover:scale-110 transition-transform duration-300'>
                                <Icon.Phone className='text-white text-lg' weight='bold' />
                            </div>
                            <div className='text'>
                                <div className='text-xs text-gray-500 font-semibold uppercase tracking-wider'>Free Consultation</div>
                                <div className='number text-sm font-bold text-gray-900'>+123 456 789</div>
                            </div>
                        </div>

                        {/* Modern CTA Button */}
                        <Link 
                            href="/contact" 
                            className='hidden lg:flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-6 py-3 rounded-2xl font-semibold text-sm transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/25 group'
                        >
                            <Icon.ChatCircle className='text-lg group-hover:scale-110 transition-transform duration-300' weight='bold' />
                            <span>Get Quote</span>
                            <Icon.ArrowUpRight className='text-sm opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300' weight='bold' />
                        </Link>

                        {/* Modern Mobile Menu Button */}
                        <button
                            className='lg:hidden relative w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-2xl transition-all duration-300 hover:scale-105 focus:ring-4 focus:ring-blue-500/20 group'
                            onClick={toggleMobileMenu}
                            aria-label="Toggle mobile menu"
                        >
                            <div className='absolute inset-0 flex items-center justify-center'>
                                <div className='relative w-6 h-6'>
                                    <span className={`absolute top-1.5 left-0 w-6 h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${
                                        mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                                    }`}></span>
                                    <span className={`absolute top-3 left-0 w-6 h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${
                                        mobileMenuOpen ? 'opacity-0' : ''
                                    }`}></span>
                                    <span className={`absolute top-4.5 left-0 w-6 h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${
                                        mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                                    }`}></span>
                                </div>
                            </div>
                        </button>
                    </div>
                </div>

                {/* Modern Mobile Navigation */}
                <nav className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
                    mobileMenuOpen ? 'max-h-[600px] opacity-100 pb-6' : 'max-h-0 opacity-0'
                }`}>
                    <div className='mobile-menu-content pt-4 border-t border-gray-100'>
                        <ul className='space-y-2'>
                            {navItems.map((item, index) => {
                                const IconComponent = item.icon;
                                return (
                                    <li key={item.href} className={`nav-item-mobile transition-all duration-300 ${
                                        mobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
                                    }`} style={{transitionDelay: `${index * 50}ms`}}>
                                        <Link 
                                            className={`nav-link-mobile flex items-center justify-between p-4 rounded-2xl transition-all duration-300 group ${
                                                pathname === item.href 
                                                    ? 'text-blue-600 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100' 
                                                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                                            }`} 
                                            href={item.href}
                                            onClick={closeMobileMenu}
                                        >
                                            <div className='flex items-center gap-3'>
                                                <div className={`p-2 rounded-xl transition-all duration-300 ${
                                                    pathname === item.href 
                                                        ? 'bg-blue-500 text-white' 
                                                        : 'bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-600'
                                                }`}>
                                                    <IconComponent size={18} weight='bold' />
                                                </div>
                                                <span className='font-semibold'>{item.label}</span>
                                            </div>
                                            <Icon.CaretRight className={`text-sm transition-all duration-300 ${
                                                pathname === item.href ? 'text-blue-600' : 'text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1'
                                            }`} weight='bold' />
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>

                        {/* Mobile Contact Card */}
                        <div className='mt-6 p-4 bg-gradient-to-r from-gray-50 to-blue-50 border border-gray-200 rounded-2xl'>
                            <div className='flex items-center gap-3 mb-3'>
                                <div className='p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl'>
                                    <Icon.Phone className='text-white text-lg' weight='bold' />
                                </div>
                                <div>
                                    <div className='text-xs text-gray-500 font-semibold uppercase tracking-wider'>Free Consultation</div>
                                    <div className='text-lg font-bold text-gray-900'>+123 456 789</div>
                                </div>
                            </div>
                            
                            <Link 
                                href="/contact" 
                                className='flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300 w-full group'
                                onClick={closeMobileMenu}
                            >
                                <Icon.ChatCircle className='text-lg' weight='bold' />
                                <span>Get Free Quote</span>
                                <Icon.ArrowUpRight className='text-sm opacity-70 group-hover:opacity-100 transition-opacity duration-300' weight='bold' />
                            </Link>
                        </div>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Menu;