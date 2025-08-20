import React from 'react';
import * as Icon from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';

const TopNav = () => {
    return (
        <div className='bg-gradient-to-r from-gray-900 via-slate-800 to-gray-900 border-b border-gray-700/50'>
            <div className='container mx-auto px-4'>
                <div className='flex items-center justify-between h-12'>
                    {/* Left Block - Contact Information */}
                    <div className='left-block flex items-center gap-6'>
                        {/* Location - Hidden on mobile and tablet */}
                        <div className='location hidden lg:flex items-center gap-2 text-gray-300 hover:text-white transition-colors duration-300 group'>
                            <div className='p-1 rounded-lg bg-blue-500/10 group-hover:bg-blue-500/20 transition-colors duration-300'>
                                <Icon.MapPin className='text-blue-400 text-sm' weight="bold" />
                            </div>
                            <span className='text-sm font-medium'>160 Broadway 12th floor, New York</span>
                        </div>

                        {/* Email */}
                        <div className='mail flex items-center gap-2 text-gray-300 hover:text-white transition-colors duration-300 group'>
                            <div className='p-1 rounded-lg bg-purple-500/10 group-hover:bg-purple-500/20 transition-colors duration-300'>
                                <Icon.Envelope className='text-purple-400 text-sm' weight="bold" />
                            </div>
                            <span className='text-sm font-medium max-sm:hidden'>info@newinfo.com.ng</span>
                        </div>
                    </div>

                    {/* Right Block - Social Links & CTA */}
                    <div className='right-block flex items-center gap-4'>
                        {/* Social Media Icons */}
                        <div className="social-links hidden sm:flex items-center gap-2">
                            <Link
                                className="social-item w-8 h-8 rounded-xl bg-white/5 border border-white/10 hover:bg-blue-500 hover:border-blue-500 flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                                href="https://facebook.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Follow us on Facebook"
                            >
                                <Icon.FacebookLogo size={14} className="text-gray-400 group-hover:text-white transition-colors duration-300" weight="bold" />
                            </Link>

                            <Link
                                className="social-item w-8 h-8 rounded-xl bg-white/5 border border-white/10 hover:bg-blue-600 hover:border-blue-600 flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                                href="https://linkedin.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Connect with us on LinkedIn"
                            >
                                <Icon.LinkedinLogo size={14} className="text-gray-400 group-hover:text-white transition-colors duration-300" weight="bold" />
                            </Link>

                            <Link
                                className="social-item w-8 h-8 rounded-xl bg-white/5 border border-white/10 hover:bg-sky-500 hover:border-sky-500 flex items-center justify-center transition-all duration-300 hover:scale-110 group max-lg:hidden"
                                href="https://twitter.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Follow us on Twitter"
                            >
                                <Icon.TwitterLogo size={14} className="text-gray-400 group-hover:text-white transition-colors duration-300" weight="bold" />
                            </Link>

                            <Link
                                className="social-item w-8 h-8 rounded-xl bg-white/5 border border-white/10 hover:bg-pink-500 hover:border-pink-500 flex items-center justify-center transition-all duration-300 hover:scale-110 group max-lg:hidden"
                                href="https://instagram.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Follow us on Instagram"
                            >
                                <Icon.InstagramLogo size={14} className="text-gray-400 group-hover:text-white transition-colors duration-300" weight="bold" />
                            </Link>
                        </div>

                        {/* Mini CTA Button */}
                        <div className='hidden md:block'>
                            <Link
                                href="/contact"
                                className='inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25'
                            >
                                <Icon.Lightning className='text-sm' weight="bold" />
                                <span>Free Consultation</span>
                            </Link>
                        </div>

                        {/* Language Selector - Optional */}
                        <div className='language-selector hidden xl:flex items-center gap-1 text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer'>
                            <Icon.Globe className='text-sm' weight="bold" />
                            <span className='text-sm font-medium'>EN</span>
                            <Icon.CaretDown className='text-xs' weight="bold" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopNav;