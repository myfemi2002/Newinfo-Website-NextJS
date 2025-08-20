'use client'
import React, { useRef, useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination, EffectFade } from 'swiper/modules';
import * as Icon from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const Slider = () => {
    const [activeSlide, setActiveSlide] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const [slideDirection, setSlideDirection] = useState('left');
    const swiperRef = useRef(null);
    const particlesRef = useRef(null);

    // Sleek modern slider data with dissolving patterns
    const slides = [
        {
            id: 1,
            badge: "Innovation",
            title: "Transform Your Business",
            highlight: "with AI & Technology",
            description: "Harness the power of cutting-edge artificial intelligence and modern technology to revolutionize your business operations and accelerate growth.",
            ctaText: "Start Your Journey",
            ctaLink: "/contact",
            secondaryCtaText: "Watch Demo",
            secondaryCtaLink: "/demo",
            backgroundImage: "/images/slider/slider-3.png",
            dissolvePattern: "pixelate", // Pixelated dissolve effect
            stats: [
                { number: "500+", label: "Projects Delivered" },
                { number: "98%", label: "Client Satisfaction" },
                { number: "24/7", label: "Support Available" }
            ]
        },
        {
            id: 2,
            badge: "Development",
            title: "Build Tomorrow's",
            highlight: "Digital Solutions",
            description: "From cloud-native applications to enterprise software, we craft scalable solutions that drive digital transformation and business success.",
            ctaText: "View Portfolio",
            ctaLink: "/case-studies",
            secondaryCtaText: "Our Process",
            secondaryCtaLink: "/process",
            backgroundImage: "/images/slider/slider-2.png",
            dissolvePattern: "waves", // Wave dissolve effect
            stats: [
                { number: "150+", label: "Apps Built" },
                { number: "10M+", label: "Users Reached" },
                { number: "99.9%", label: "Uptime SLA" }
            ]
        },
        {
            id: 3,
            badge: "Support",
            title: "Enterprise-Grade",
            highlight: "Infrastructure & Support",
            description: "Robust, secure, and scalable infrastructure solutions backed by world-class support that keeps your business running smoothly 24/7.",
            ctaText: "Get Support",
            ctaLink: "/contact",
            secondaryCtaText: "Learn More",
            secondaryCtaLink: "/infrastructure",
            backgroundImage: "/images/slider/slider-1.png",
            dissolvePattern: "radial", // Radial dissolve effect
            stats: [
                { number: "99.99%", label: "Uptime Rate" },
                { number: "<2min", label: "Response Time" },
                { number: "Global", label: "Coverage" }
            ]
        }
    ];

    // Enhanced Particles.js configuration
    const particlesConfig = {
        particles: {
            number: { 
                value: 120, 
                density: { enable: true, value_area: 1200 } 
            },
            color: { 
                value: ["#ffffff", "#3b82f6", "#8b5cf6", "#06b6d4", "#10b981"] 
            },
            shape: { 
                type: ["circle", "edge"], 
                stroke: { width: 0, color: "#000000" },
                polygon: { nb_sides: 5 },
                image: { src: "img/github.svg", width: 100, height: 100 }
            },
            opacity: { 
                value: 0.15, 
                random: true, 
                anim: { enable: true, speed: 0.8, opacity_min: 0.02, sync: false } 
            },
            size: { 
                value: 3, 
                random: true, 
                anim: { enable: true, speed: 2, size_min: 0.3, sync: false } 
            },
            line_linked: { 
                enable: true, 
                distance: 180, 
                color: "#ffffff", 
                opacity: 0.08, 
                width: 1.2 
            },
            move: { 
                enable: true, 
                speed: 1.2, 
                direction: "none", 
                random: true, 
                straight: false, 
                out_mode: "out", 
                bounce: false,
                attract: { enable: false, rotateX: 600, rotateY: 1200 } 
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: { 
                onhover: { enable: true, mode: ["grab", "bubble"] }, 
                onclick: { enable: true, mode: "push" },
                resize: true
            },
            modes: { 
                grab: { 
                    distance: 250, 
                    line_linked: { opacity: 0.4 } 
                }, 
                bubble: { 
                    distance: 200, 
                    size: 6, 
                    duration: 2, 
                    opacity: 0.6, 
                    speed: 3 
                },
                push: { particles_nb: 4 },
                remove: { particles_nb: 2 }
            }
        },
        retina_detect: true
    };

    // Initialize effects and particles
    useEffect(() => {
        setIsVisible(true);
        
        const loadParticles = async () => {
            try {
                // Try to load particles.js from CDN
                if (typeof window !== 'undefined') {
                    // Load particles.js script
                    const script = document.createElement('script');
                    script.src = 'https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js';
                    script.onload = () => {
                        if (window.particlesJS) {
                            window.particlesJS('particles-js', particlesConfig);
                        }
                    };
                    script.onerror = () => {
                        console.log('Particles.js failed to load, using fallback');
                        createCustomParticles();
                    };
                    document.head.appendChild(script);
                }
            } catch (error) {
                console.log('Error loading particles.js:', error);
                createCustomParticles();
            }
        };

        const createCustomParticles = () => {
            const container = particlesRef.current;
            if (!container) return;
            
            container.innerHTML = '';
            for (let i = 0; i < 60; i++) {
                const particle = document.createElement('div');
                particle.className = 'modern-particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.animationDuration = (Math.random() * 20 + 15) + 's';
                particle.style.animationDelay = Math.random() * 8 + 's';
                
                // Add random colors
                const colors = ['rgba(255,255,255,0.6)', 'rgba(59,130,246,0.5)', 'rgba(139,92,246,0.5)', 'rgba(6,182,212,0.5)'];
                const randomColor = colors[Math.floor(Math.random() * colors.length)];
                particle.style.background = `radial-gradient(circle, ${randomColor} 0%, transparent 70%)`;
                
                container.appendChild(particle);
            }
        };

        loadParticles();
    }, []);

    const handleSlideChange = (swiper) => {
        setActiveSlide(swiper.activeIndex);
        setSlideDirection(slides[swiper.activeIndex]?.dissolvePattern || 'pixelate');
    };

    // Get dissolve class based on pattern
    const getDissolveClass = (pattern) => {
        switch(pattern) {
            case 'pixelate':
                return 'animate-dissolve-pixelate';
            case 'waves':
                return 'animate-dissolve-waves';
            case 'radial':
                return 'animate-dissolve-radial';
            default:
                return 'animate-dissolve-pixelate';
        }
    };

    return (
        <section className='hero-slider relative w-full h-screen overflow-hidden bg-gray-900'>
            {/* Enhanced Particles Background */}
            <div id="particles-js" className="absolute inset-0 z-0 opacity-50"></div>
            <div ref={particlesRef} className="particles-fallback absolute inset-0 z-0 opacity-30"></div>

            {/* Modern Navigation */}
            <div className='slider-navigation absolute inset-0 z-30 pointer-events-none'>
                <button className='nav-btn prev-arrow absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center justify-center hover:bg-white/10 hover:scale-110 transition-all duration-500 pointer-events-auto group'>
                    <Icon.CaretLeft className='text-white text-xl group-hover:translate-x-[-2px] transition-transform duration-300' weight='bold'/>
                </button>
                
                <button className='nav-btn next-arrow absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center justify-center hover:bg-white/10 hover:scale-110 transition-all duration-500 pointer-events-auto group'>
                    <Icon.CaretRight className='text-white text-xl group-hover:translate-x-[2px] transition-transform duration-300' weight='bold'/>
                </button>
            </div>

            {/* Sleek Progress Indicator */}
            <div className='progress-indicator absolute top-8 right-8 z-30'>
                <div className='flex items-center gap-4 bg-black/20 backdrop-blur-xl rounded-full px-6 py-3 border border-white/10'>
                    <div className='flex gap-2'>
                        {slides.map((_, index) => (
                            <div
                                key={index}
                                className={`w-2 h-2 rounded-full transition-all duration-500 ${
                                    index === activeSlide ? 'bg-white w-8' : 'bg-white/30'
                                }`}
                            />
                        ))}
                    </div>
                    <div className='w-px h-4 bg-white/20'></div>
                    <span className='text-white/80 text-sm font-medium tracking-wider'>
                        {String(activeSlide + 1).padStart(2, '0')}
                    </span>
                </div>
            </div>

            {/* Main Slider */}
            <div className='slider-container h-full'>
                <Swiper
                    ref={swiperRef}
                    spaceBetween={0}
                    slidesPerView={1}
                    navigation={{
                        prevEl: '.prev-arrow',
                        nextEl: '.next-arrow'
                    }}
                    loop={true}
                    pagination={false}
                    speed={1400}
                    effect="fade"
                    fadeEffect={{ crossFade: true }}
                    modules={[Autoplay, Navigation, EffectFade]}
                    className='h-full'
                    autoplay={{
                        delay: 8000,
                        disableOnInteraction: false
                    }}
                    onSlideChange={handleSlideChange}
                >
                    {slides.map((slide, index) => (
                        <SwiperSlide key={slide.id}>
                            <div className='relative w-full h-full flex items-center'>
                                {/* Background Image with Dissolving Patterns */}
                                <div className='absolute inset-0'>
                                    <div 
                                        className={`absolute inset-0 bg-cover bg-center bg-no-repeat ${getDissolveClass(slide.dissolvePattern)}`}
                                        style={{ backgroundImage: `url(${slide.backgroundImage})` }}
                                    />
                                    {/* Modern gradient overlay */}
                                    <div className='absolute inset-0 bg-gradient-to-br from-black/60 via-black/20 to-black/80'></div>
                                    {/* Enhanced geometric overlay patterns */}
                                    <div className='absolute inset-0 opacity-[0.03]'>
                                        <div className='absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_25%_25%,white_1px,transparent_1px)] bg-[length:100px_100px]'></div>
                                        <div className='absolute top-0 right-0 w-full h-full bg-[linear-gradient(45deg,transparent_49%,white_49%,white_51%,transparent_51%)] bg-[length:60px_60px] opacity-50'></div>
                                    </div>
                                </div>

                                {/* Content Layout */}
                                <div className='relative z-20 container mx-auto px-6 lg:px-8'>
                                    <div className='grid lg:grid-cols-2 gap-12 items-center min-h-screen py-20'>
                                        {/* Text Content */}
                                        <div className='space-y-8 lg:pr-12'>
                                            {/* Badge */}
                                            <div className={`inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-xl border border-blue-400/20 px-4 py-2 rounded-full text-blue-300 text-sm font-medium tracking-wider transition-all duration-700 ${isVisible ? 'animate-slide-up opacity-100' : 'opacity-0 translate-y-4'}`} style={{animationDelay: '0.2s'}}>
                                                <Icon.Sparkle className='text-blue-400' size={16} weight='fill' />
                                                {slide.badge}
                                            </div>

                                            {/* Main Title */}
                                            <div className={`space-y-4 transition-all duration-700 ${isVisible ? 'animate-slide-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{animationDelay: '0.4s'}}>
                                                <h1 className='text-5xl lg:text-7xl font-black leading-tight tracking-tight'>
                                                    <span className='text-white block'>{slide.title}</span>
                                                    <span className='bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent block animate-gradient'>
                                                        {slide.highlight}
                                                    </span>
                                                </h1>
                                            </div>

                                            {/* Description */}
                                            <p className={`text-xl text-gray-300 leading-relaxed max-w-xl transition-all duration-700 ${isVisible ? 'animate-slide-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{animationDelay: '0.6s'}}>
                                                {slide.description}
                                            </p>

                                            {/* CTA Buttons */}
                                            <div className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 ${isVisible ? 'animate-slide-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{animationDelay: '0.8s'}}>
                                                <Link 
                                                    href={slide.ctaLink}
                                                    className='group relative bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 overflow-hidden hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25'
                                                >
                                                    <span className='relative z-10'>{slide.ctaText}</span>
                                                    <Icon.ArrowRight className='relative z-10 text-lg group-hover:translate-x-1 transition-transform duration-300' weight='bold' />
                                                    <div className='absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                                                </Link>
                                                
                                                <Link 
                                                    href={slide.secondaryCtaLink}
                                                    className='group bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 hover:scale-105'
                                                >
                                                    <Icon.Play className='text-lg' weight='fill' />
                                                    <span>{slide.secondaryCtaText}</span>
                                                </Link>
                                            </div>
                                        </div>

                                        {/* Stats Panel */}
                                        <div className={`lg:flex justify-end hidden transition-all duration-700 ${isVisible ? 'animate-slide-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{animationDelay: '1s'}}>
                                            <div className='bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 max-w-sm w-full'>
                                                <h3 className='text-white text-lg font-semibold mb-6 flex items-center gap-2'>
                                                    <Icon.ChartLine className='text-blue-400' size={20} weight='bold' />
                                                    Key Metrics
                                                </h3>
                                                <div className='space-y-6'>
                                                    {slide.stats.map((stat, statIndex) => (
                                                        <div key={statIndex} className='flex justify-between items-center'>
                                                            <span className='text-gray-400 text-sm'>{stat.label}</span>
                                                            <span className='text-white font-bold text-lg'>{stat.number}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Enhanced Floating Elements */}
                                <div className='absolute inset-0 pointer-events-none overflow-hidden'>
                                    <div className='floating-element absolute top-1/4 right-1/4 w-3 h-3 bg-blue-400/40 rounded-full animate-float-slow'></div>
                                    <div className='floating-element absolute bottom-1/3 left-1/5 w-4 h-4 bg-purple-400/30 rounded-full animate-float-medium'></div>
                                    <div className='floating-element absolute top-1/2 right-1/5 w-2 h-2 bg-cyan-400/50 rounded-full animate-float-fast'></div>
                                    <div className='floating-element absolute top-3/4 left-1/3 w-2.5 h-2.5 bg-green-400/35 rounded-full animate-float-slow'></div>
                                    <div className='floating-element absolute bottom-1/4 right-1/3 w-1.5 h-1.5 bg-yellow-400/45 rounded-full animate-float-medium'></div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* Modern Progress Bar */}
            <div className='absolute bottom-0 left-0 right-0 z-30 h-1 bg-white/10'>
                <div 
                    className='h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000 ease-out'
                    style={{ width: `${((activeSlide + 1) / slides.length) * 100}%` }}
                />
            </div>

            <style jsx>{`
                /* Dissolving Pattern Animations */
                @keyframes dissolve-pixelate {
                    0% { 
                        filter: pixelate(20px) opacity(0.3);
                        transform: scale(1.1);
                        clip-path: polygon(
                            0% 0%, 20% 0%, 20% 20%, 40% 20%, 40% 40%, 
                            60% 40%, 60% 60%, 80% 60%, 80% 80%, 100% 80%, 
                            100% 100%, 0% 100%
                        );
                    }
                    50% {
                        filter: pixelate(5px) opacity(0.8);
                        transform: scale(1.08);
                        clip-path: polygon(
                            0% 0%, 50% 0%, 50% 25%, 75% 25%, 75% 50%, 
                            100% 50%, 100% 75%, 100% 100%, 0% 100%
                        );
                    }
                    100% { 
                        filter: pixelate(0px) opacity(1);
                        transform: scale(1.05);
                        clip-path: polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%);
                    }
                }
                
                @keyframes dissolve-waves {
                    0% { 
                        transform: scale(1.1);
                        opacity: 0.3;
                        clip-path: circle(10% at 50% 100%);
                        filter: blur(8px);
                    }
                    25% {
                        clip-path: ellipse(30% 20% at 50% 80%);
                        filter: blur(5px);
                    }
                    50% {
                        clip-path: ellipse(60% 40% at 50% 60%);
                        filter: blur(3px);
                        opacity: 0.7;
                    }
                    75% {
                        clip-path: ellipse(80% 70% at 50% 40%);
                        filter: blur(1px);
                        opacity: 0.9;
                    }
                    100% { 
                        transform: scale(1.05);
                        opacity: 1;
                        clip-path: ellipse(100% 100% at 50% 50%);
                        filter: blur(0px);
                    }
                }
                
                @keyframes dissolve-radial {
                    0% { 
                        transform: scale(1.15) rotate(2deg);
                        opacity: 0.2;
                        clip-path: circle(5% at 50% 50%);
                        filter: brightness(1.5) contrast(1.2);
                    }
                    20% {
                        clip-path: circle(15% at 50% 50%);
                        filter: brightness(1.3) contrast(1.1);
                    }
                    40% {
                        clip-path: circle(35% at 50% 50%);
                        opacity: 0.6;
                        filter: brightness(1.2) contrast(1.05);
                    }
                    60% {
                        clip-path: circle(55% at 50% 50%);
                        opacity: 0.8;
                        filter: brightness(1.1) contrast(1.02);
                    }
                    80% {
                        clip-path: circle(75% at 50% 50%);
                        opacity: 0.95;
                        filter: brightness(1.05) contrast(1.01);
                    }
                    100% { 
                        transform: scale(1.05) rotate(0deg);
                        opacity: 1;
                        clip-path: circle(100% at 50% 50%);
                        filter: brightness(1) contrast(1);
                    }
                }
                
                @keyframes slide-up {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                @keyframes gradient {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
                
                @keyframes float-slow {
                    0%, 100% { transform: translateY(0px) translateX(0px) scale(1); }
                    33% { transform: translateY(-25px) translateX(15px) scale(1.1); }
                    66% { transform: translateY(-12px) translateX(-12px) scale(0.9); }
                }
                
                @keyframes float-medium {
                    0%, 100% { transform: translateY(0px) scale(1) rotate(0deg); }
                    50% { transform: translateY(-20px) scale(1.2) rotate(180deg); }
                }
                
                @keyframes float-fast {
                    0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
                    25% { transform: translateY(-12px) rotate(90deg) scale(1.1); }
                    50% { transform: translateY(-24px) rotate(180deg) scale(0.8); }
                    75% { transform: translateY(-12px) rotate(270deg) scale(1.1); }
                }
                
                /* Apply dissolving animations */
                .animate-dissolve-pixelate {
                    animation: dissolve-pixelate 2.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
                }
                
                .animate-dissolve-waves {
                    animation: dissolve-waves 2.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
                }
                
                .animate-dissolve-radial {
                    animation: dissolve-radial 2.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
                }
                
                .animate-slide-up {
                    animation: slide-up 0.8s ease-out forwards;
                }
                
                .animate-gradient {
                    background-size: 200% 200%;
                    animation: gradient 3s ease infinite;
                }
                
                .animate-float-slow {
                    animation: float-slow 12s ease-in-out infinite;
                }
                
                .animate-float-medium {
                    animation: float-medium 8s ease-in-out infinite;
                }
                
                .animate-float-fast {
                    animation: float-fast 6s ease-in-out infinite;
                }
                
                /* Enhanced particle styles */
                .modern-particle {
                    position: absolute;
                    width: 3px;
                    height: 3px;
                    background: radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(59,130,246,0.4) 50%, transparent 100%);
                    border-radius: 50%;
                    animation: float-slow linear infinite;
                    box-shadow: 0 0 6px rgba(255,255,255,0.3);
                }
                
                .particles-fallback {
                    pointer-events: none;
                }
                
                /* Particles.js container styles */
                #particles-js {
                    position: absolute !important;
                    top: 0 !important;
                    left: 0 !important;
                    width: 100% !important;
                    height: 100% !important;
                    pointer-events: none;
                }
                
                #particles-js canvas {
                    position: absolute !important;
                    top: 0 !important;
                    left: 0 !important;
                    width: 100% !important;
                    height: 100% !important;
                    pointer-events: auto;
                }
                
                /* Mobile optimizations */
                @media (max-width: 768px) {
                    .modern-particle {
                        width: 2px;
                        height: 2px;
                    }
                    
                    #particles-js {
                        opacity: 0.3 !important;
                    }
                    
                    .animate-dissolve-pixelate,
                    .animate-dissolve-waves,
                    .animate-dissolve-radial {
                        animation-duration: 2s;
                    }
                    
                    /* Fallback for mobile browsers that don't support clip-path */
                    .animate-dissolve-pixelate {
                        animation: dissolve-pixelate-mobile 2s ease-out;
                    }
                    
                    .animate-dissolve-waves {
                        animation: dissolve-waves-mobile 2s ease-out;
                    }
                    
                    .animate-dissolve-radial {
                        animation: dissolve-radial-mobile 2s ease-out;
                    }
                }
                
                /* Mobile fallback animations */
                @keyframes dissolve-pixelate-mobile {
                    0% { opacity: 0.3; transform: scale(1.1) translateY(-20px); filter: blur(5px); }
                    100% { opacity: 1; transform: scale(1.05) translateY(0); filter: blur(0px); }
                }
                
                @keyframes dissolve-waves-mobile {
                    0% { opacity: 0.3; transform: scale(1.1) translateX(-30px); filter: blur(6px); }
                    100% { opacity: 1; transform: scale(1.05) translateX(0); filter: blur(0px); }
                }
                
                @keyframes dissolve-radial-mobile {
                    0% { opacity: 0.2; transform: scale(1.15) rotate(5deg); filter: blur(8px); }
                    100% { opacity: 1; transform: scale(1.05) rotate(0deg); filter: blur(0px); }
                }
                
                /* Performance optimizations */
                .hero-slider * {
                    will-change: transform, opacity;
                }
                
                /* Smooth scrollbar */
                ::-webkit-scrollbar {
                    width: 0px;
                    background: transparent;
                }
                
                /* Enhanced backdrop blur support */
                @supports (backdrop-filter: blur(20px)) {
                    .backdrop-blur-xl {
                        backdrop-filter: blur(20px);
                    }
                    .backdrop-blur-2xl {
                        backdrop-filter: blur(40px);
                    }
                }
                
                /* Browser support for clip-path */
                @supports not (clip-path: circle(50%)) {
                    .animate-dissolve-pixelate {
                        animation: dissolve-pixelate-mobile 2.5s ease-out;
                    }
                    
                    .animate-dissolve-waves {
                        animation: dissolve-waves-mobile 2.8s ease-out;
                    }
                    
                    .animate-dissolve-radial {
                        animation: dissolve-radial-mobile 2.2s ease-out;
                    }
                }
            `}</style>
        </section>
    );
};

export default Slider;