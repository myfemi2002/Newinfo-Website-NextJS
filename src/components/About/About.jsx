'use client';
import React, { useState, useEffect, useRef } from 'react';
import * as Icon from '@phosphor-icons/react/dist/ssr';
import Image from 'next/image';

const About = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [animateStats, setAnimateStats] = useState(false);
    const [animateMissions, setAnimateMissions] = useState(false);
    const [animateImages, setAnimateImages] = useState(false);
    const sectionRef = useRef(null);
    const statsRef = useRef(null);
    const missionsRef = useRef(null);
    const imagesRef = useRef(null);

    // Company achievements stats
    const achievements = [
        { 
            icon: Icon.Users, 
            number: 500, 
            suffix: '+', 
            label: 'Happy Clients',
            color: 'from-blue-500 to-cyan-500'
        },
        { 
            icon: Icon.Code, 
            number: 150, 
            suffix: '+', 
            label: 'Projects Delivered',
            color: 'from-purple-500 to-pink-500'
        },
        { 
            icon: Icon.Trophy, 
            number: 98, 
            suffix: '%', 
            label: 'Success Rate',
            color: 'from-green-500 to-emerald-500'
        },
        { 
            icon: Icon.Clock, 
            number: 24, 
            suffix: '/7', 
            label: 'Support Available',
            color: 'from-orange-500 to-red-500'
        }
    ];

    // Success missions
    const missions = [
        {
            icon: Icon.Lightbulb,
            title: 'Innovation Excellence',
            description: 'Delivering cutting-edge technology solutions that transform business operations and drive digital growth.',
            color: 'from-blue-500 to-cyan-500'
        },
        {
            icon: Icon.Target,
            title: 'Client Success Focus',
            description: 'Ensuring every project exceeds expectations with our dedicated team and proven methodologies.',
            color: 'from-purple-500 to-pink-500'
        }
    ];

    // Enhanced Intersection Observer for staggered animations
    useEffect(() => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '-50px 0px'
        };

        const mainObserver = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            observerOptions
        );

        const statsObserver = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTimeout(() => setAnimateStats(true), 200);
                }
            },
            observerOptions
        );

        const missionsObserver = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTimeout(() => setAnimateMissions(true), 400);
                }
            },
            observerOptions
        );

        const imagesObserver = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTimeout(() => setAnimateImages(true), 100);
                }
            },
            observerOptions
        );

        if (sectionRef.current) mainObserver.observe(sectionRef.current);
        if (statsRef.current) statsObserver.observe(statsRef.current);
        if (missionsRef.current) missionsObserver.observe(missionsRef.current);
        if (imagesRef.current) imagesObserver.observe(imagesRef.current);

        return () => {
            if (sectionRef.current) mainObserver.unobserve(sectionRef.current);
            if (statsRef.current) statsObserver.unobserve(statsRef.current);
            if (missionsRef.current) missionsObserver.unobserve(missionsRef.current);
            if (imagesRef.current) imagesObserver.unobserve(imagesRef.current);
        };
    }, []);

    // Enhanced counter animation with easing
    const AnimatedCounter = ({ end, suffix, duration = 2500 }) => {
        const [count, setCount] = useState(0);

        useEffect(() => {
            if (!animateStats) return;

            let startTime;
            const startCount = 0;
            
            // Easing function for smooth animation
            const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
            
            const animate = (currentTime) => {
                if (!startTime) startTime = currentTime;
                const progress = Math.min((currentTime - startTime) / duration, 1);
                const easedProgress = easeOutCubic(progress);
                
                if (progress < 1) {
                    setCount(Math.floor(startCount + (end - startCount) * easedProgress));
                    requestAnimationFrame(animate);
                } else {
                    setCount(end);
                }
            };
            
            requestAnimationFrame(animate);
        }, [animateStats, end, duration]);

        return <span>{count}{suffix}</span>;
    };

    return (
        <section className="about-section relative py-20 lg:py-32 bg-white overflow-hidden">
            {/* Enhanced Background Elements with Animation */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-blue-50/30 rounded-full blur-3xl animate-floating"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-50/20 rounded-full blur-3xl animate-floating-delayed"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-blue-50/10 to-purple-50/10 rounded-full blur-3xl animate-pulse-slow"></div>
            </div>

            <div className="container mx-auto px-6 lg:px-8" ref={sectionRef}>
                {/* Main Content Section */}
                <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
                    {/* Left Column - Enhanced Image Section */}
                    <div 
                        ref={imagesRef}
                        className={`image-column transition-all duration-1200 ease-out ${
                            animateImages ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 -translate-x-12 scale-95'
                        }`}
                    >
                        <div className="relative">
                            {/* Main Image Container with Enhanced Creative Layout */}
                            <div className="relative">
                                {/* Animated Background Blue Shape */}
                                <div className={`absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-600 rounded-[3rem] transform rotate-6 scale-105 opacity-10 transition-all duration-1000 ${
                                    animateImages ? 'animate-wiggle' : ''
                                }`}></div>
                                
                                {/* Primary Image with Staggered Animation */}
                                <div className={`relative bg-white rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/20 transform hover:scale-105 transition-all duration-700 hover:shadow-blue-900/30 ${
                                    animateImages ? 'animate-slide-up-bounce' : ''
                                }`} style={{ animationDelay: '0.2s' }}>
                                    <div className="aspect-[4/3] bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center group overflow-hidden relative">
                                        {/* Main Business Image */}
                                        <Image
                                            src="/images/about/ict_company_hall.jpeg"
                                            alt="Newinfo Global Solutions - Professional Business Services"
                                            fill
                                            className="object-cover transition-all duration-700 group-hover:scale-110"
                                            priority
                                        />
                                        {/* Animated overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-purple-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                        
                                        {/* Optional overlay content */}
                                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                            <div className="text-center text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                                <Icon.Play className="mx-auto text-4xl mb-2" weight="fill" />
                                                <p className="text-sm font-medium">Watch Our Story</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Enhanced Secondary Floating Image */}
                                <div className={`absolute -bottom-6 -right-6 w-48 h-36 bg-white rounded-2xl overflow-hidden shadow-xl border-4 border-white transform hover:scale-110 transition-all duration-700 hover:rotate-2 hover:shadow-2xl ${
                                    animateImages ? 'animate-slide-in-right' : 'translate-x-full opacity-0'
                                }`} style={{ animationDelay: '0.6s' }}>
                                    <div className="w-full h-full bg-gradient-to-br from-orange-50 to-yellow-50 flex items-center justify-center group">
                                        <div className="text-center transform group-hover:scale-110 transition-all duration-300">
                                            <Icon.Code className="mx-auto text-3xl text-orange-500 mb-2 animate-bounce-subtle" weight="bold" />
                                            <p className="text-xs text-gray-600 font-medium">Development</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Enhanced Blue Accent Circle */}
                                <div className={`absolute -top-8 -left-8 w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full opacity-90 transition-all duration-1000 ${
                                    animateImages ? 'animate-pulse-glow scale-100' : 'scale-0'
                                }`} style={{ animationDelay: '0.4s' }}></div>

                                {/* Additional floating elements */}
                                <div className={`absolute top-4 right-4 w-6 h-6 bg-purple-400 rounded-full opacity-60 transition-all duration-1000 ${
                                    animateImages ? 'animate-floating-small' : 'opacity-0'
                                }`} style={{ animationDelay: '0.8s' }}></div>
                                <div className={`absolute bottom-16 left-8 w-4 h-4 bg-yellow-400 rounded-full opacity-70 transition-all duration-1000 ${
                                    animateImages ? 'animate-floating-small-delayed' : 'opacity-0'
                                }`} style={{ animationDelay: '1s' }}></div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Enhanced Content */}
                    <div className={`content-column space-y-8 transition-all duration-1200 ease-out ${
                        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
                    }`}>
                        {/* Section Badge with Animation */}
                        <div className={`inline-flex items-center gap-2 bg-blue-50 border border-blue-200 px-4 py-2 rounded-full text-blue-600 text-sm font-semibold tracking-wider transition-all duration-800 hover:scale-105 hover:shadow-lg ${
                            isVisible ? 'animate-slide-in-left' : ''
                        }`} style={{ animationDelay: '0.2s' }}>
                            <Icon.Info className="text-blue-500 animate-pulse-subtle" size={16} weight="bold" />
                            ABOUT US
                        </div>

                        {/* Main Heading with Staggered Animation */}
                        <div className={`heading-group space-y-4 transition-all duration-1000 ${
                            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`} style={{ animationDelay: '0.4s' }}>
                            <h2 className="text-4xl lg:text-5xl font-black leading-tight text-gray-900 animate-text-reveal">
                                Take Your Business to the{' '}
                                <span className="text-blue-600 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent animate-gradient-x">
                                    Next Level
                                </span>
                            </h2>
                            
                            <p className={`text-lg text-gray-600 leading-relaxed transition-all duration-1000 ${
                                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                            }`} style={{ animationDelay: '0.6s' }}>
                                <span className="font-semibold text-gray-900">Newinfo Global Solutions Ltd</span> is an innovative IT company dedicated to transforming businesses through cutting-edge technology solutions, software development, and comprehensive digital services.
                            </p>
                        </div>

                        {/* Enhanced Success Missions */}
                        <div ref={missionsRef} className="missions space-y-4">
                            {missions.map((mission, index) => {
                                const IconComponent = mission.icon;
                                return (
                                    <div 
                                        key={index}
                                        className={`mission-item flex items-start gap-4 p-4 bg-gray-50 rounded-2xl hover:shadow-xl hover:bg-white transition-all duration-500 group transform hover:-translate-y-1 hover:scale-[1.02] ${
                                            animateMissions ? 'animate-slide-up-stagger opacity-100' : 'opacity-0 translate-y-8'
                                        }`}
                                        style={{ animationDelay: `${0.8 + index * 0.2}s` }}
                                    >
                                        <div className={`icon-wrapper p-3 bg-gradient-to-br ${mission.color} rounded-xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 shadow-lg group-hover:shadow-xl`}>
                                            <IconComponent className="text-white text-xl" weight="bold" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">{mission.title}</h4>
                                            <p className="text-gray-600 text-sm leading-relaxed">{mission.description}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Enhanced CTA Button */}
                        <div className={`transition-all duration-1200 ${
                            isVisible ? 'animate-slide-up-bounce opacity-100' : 'opacity-0 translate-y-8'
                        }`} style={{ animationDelay: '1.2s' }}>
                            <button className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-500 flex items-center gap-3 hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/30 relative overflow-hidden">
                                <span className="relative z-10">Discover More</span>
                                <Icon.ArrowRight className="text-lg group-hover:translate-x-2 transition-transform duration-500 relative z-10" weight="bold" />
                                {/* Button shine effect */}
                                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out"></div>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Enhanced Achievements Section */}
                <div className="achievements-section" ref={statsRef}>
                    {/* Section Header */}
                    <div className={`text-center mb-16 transition-all duration-1000 ${
                        animateStats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}>
                        <div className="flex items-center justify-center gap-4 mb-6">
                            <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent flex-1 animate-expand-width"></div>
                            <h3 className="text-2xl font-bold text-gray-900">
                                Trusted by <span className="text-blue-600 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Companies</span> Achievements
                            </h3>
                            <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent flex-1 animate-expand-width"></div>
                        </div>
                    </div>

                    {/* Enhanced Stats Grid */}
                    <div className={`grid grid-cols-2 lg:grid-cols-4 gap-8 transition-all duration-1200 ${
                        animateStats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                    }`}>
                        {achievements.map((achievement, index) => {
                            const IconComponent = achievement.icon;
                            return (
                                <div 
                                    key={index}
                                    className={`achievement-card group text-center transform hover:scale-110 transition-all duration-500 hover:-translate-y-2 ${
                                        animateStats ? 'animate-scale-in' : 'scale-0'
                                    }`}
                                    style={{ animationDelay: `${index * 150}ms` }}
                                >
                                    {/* Enhanced Icon */}
                                    <div className="icon-wrapper mb-6 inline-flex items-center justify-center w-16 h-16 bg-gray-50 rounded-2xl group-hover:scale-125 group-hover:shadow-lg transition-all duration-500 relative overflow-hidden">
                                        <IconComponent className={`text-2xl bg-gradient-to-r ${achievement.color} bg-clip-text text-transparent relative z-10`} weight="bold" />
                                        <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                                    </div>
                                    
                                    {/* Enhanced Number */}
                                    <div className="achievement-number text-4xl lg:text-5xl font-black text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                                        <AnimatedCounter end={achievement.number} suffix={achievement.suffix} />
                                    </div>
                                    
                                    {/* Enhanced Label */}
                                    <div className="achievement-label text-gray-600 font-medium group-hover:text-gray-800 transition-colors duration-300">
                                        {achievement.label}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes slide-up {
                    from {
                        opacity: 0;
                        transform: translateY(40px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes slide-up-bounce {
                    0% {
                        opacity: 0;
                        transform: translateY(60px) scale(0.9);
                    }
                    60% {
                        opacity: 1;
                        transform: translateY(-10px) scale(1.02);
                    }
                    100% {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }

                @keyframes slide-up-stagger {
                    0% {
                        opacity: 0;
                        transform: translateY(30px) scale(0.95);
                    }
                    100% {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }

                @keyframes slide-in-left {
                    from {
                        opacity: 0;
                        transform: translateX(-30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                @keyframes slide-in-right {
                    from {
                        opacity: 0;
                        transform: translateX(100px) scale(0.8);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0) scale(1);
                    }
                }

                @keyframes scale-in {
                    0% {
                        opacity: 0;
                        transform: scale(0.3) rotate(-10deg);
                    }
                    50% {
                        opacity: 1;
                        transform: scale(1.1) rotate(5deg);
                    }
                    100% {
                        opacity: 1;
                        transform: scale(1) rotate(0deg);
                    }
                }

                @keyframes floating {
                    0%, 100% {
                        transform: translateY(0px) rotate(0deg);
                    }
                    50% {
                        transform: translateY(-20px) rotate(5deg);
                    }
                }

                @keyframes floating-delayed {
                    0%, 100% {
                        transform: translateY(0px) rotate(0deg);
                    }
                    50% {
                        transform: translateY(-15px) rotate(-3deg);
                    }
                }

                @keyframes floating-small {
                    0%, 100% {
                        transform: translateY(0px);
                    }
                    50% {
                        transform: translateY(-8px);
                    }
                }

                @keyframes floating-small-delayed {
                    0%, 100% {
                        transform: translateY(0px);
                    }
                    50% {
                        transform: translateY(-6px);
                    }
                }

                @keyframes wiggle {
                    0%, 100% {
                        transform: rotate(6deg) scale(1.05);
                    }
                    25% {
                        transform: rotate(8deg) scale(1.06);
                    }
                    75% {
                        transform: rotate(4deg) scale(1.04);
                    }
                }

                @keyframes pulse-glow {
                    0%, 100% {
                        box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
                        transform: scale(1);
                    }
                    50% {
                        box-shadow: 0 0 30px rgba(59, 130, 246, 0.6);
                        transform: scale(1.05);
                    }
                }

                @keyframes pulse-subtle {
                    0%, 100% {
                        opacity: 1;
                    }
                    50% {
                        opacity: 0.7;
                    }
                }

                @keyframes pulse-slow {
                    0%, 100% {
                        opacity: 0.1;
                        transform: scale(1);
                    }
                    50% {
                        opacity: 0.2;
                        transform: scale(1.05);
                    }
                }

                @keyframes bounce-subtle {
                    0%, 100% {
                        transform: translateY(0);
                    }
                    50% {
                        transform: translateY(-5px);
                    }
                }

                @keyframes gradient-x {
                    0%, 100% {
                        background-position: 0% 50%;
                    }
                    50% {
                        background-position: 100% 50%;
                    }
                }

                @keyframes expand-width {
                    from {
                        width: 0;
                    }
                    to {
                        width: 100%;
                    }
                }

                @keyframes text-reveal {
                    from {
                        background-position: -100% 0;
                    }
                    to {
                        background-position: 100% 0;
                    }
                }

                .animate-slide-up {
                    animation: slide-up 0.8s ease-out forwards;
                }

                .animate-slide-up-bounce {
                    animation: slide-up-bounce 1s ease-out forwards;
                }

                .animate-slide-up-stagger {
                    animation: slide-up-stagger 0.8s ease-out forwards;
                }

                .animate-slide-in-left {
                    animation: slide-in-left 0.8s ease-out forwards;
                }

                .animate-slide-in-right {
                    animation: slide-in-right 0.8s ease-out forwards;
                }

                .animate-scale-in {
                    animation: scale-in 0.8s ease-out forwards;
                }

                .animate-floating {
                    animation: floating 6s ease-in-out infinite;
                }

                .animate-floating-delayed {
                    animation: floating-delayed 8s ease-in-out infinite;
                    animation-delay: 2s;
                }

                .animate-floating-small {
                    animation: floating-small 4s ease-in-out infinite;
                }

                .animate-floating-small-delayed {
                    animation: floating-small-delayed 5s ease-in-out infinite;
                    animation-delay: 1s;
                }

                .animate-wiggle {
                    animation: wiggle 2s ease-in-out infinite;
                }

                .animate-pulse-glow {
                    animation: pulse-glow 3s ease-in-out infinite;
                }

                .animate-pulse-subtle {
                    animation: pulse-subtle 3s ease-in-out infinite;
                }

                .animate-pulse-slow {
                    animation: pulse-slow 4s ease-in-out infinite;
                }

                .animate-bounce-subtle {
                    animation: bounce-subtle 2s ease-in-out infinite;
                }

                .animate-gradient-x {
                    background-size: 200% 200%;
                    animation: gradient-x 3s ease infinite;
                }

                .animate-expand-width {
                    animation: expand-width 1s ease-out forwards;
                }

                .animate-text-reveal {
                    background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.1), transparent);
                    background-size: 200% 100%;
                    animation: text-reveal 2s ease-out;
                }
                
                /* Mobile optimizations */
                @media (max-width: 768px) {
                    .achievement-card {
                        padding: 1rem;
                    }
                    
                    .achievement-number {
                        font-size: 2.5rem;
                    }
                    
                    .icon-wrapper {
                        width: 3rem;
                        height: 3rem;
                    }

                    .animate-slide-up-bounce,
                    .animate-scale-in {
                        animation-duration: 0.6s;
                    }
                }

                /* Reduce motion for accessibility */
                @media (prefers-reduced-motion: reduce) {
                    * {
                        animation-duration: 0.01ms !important;
                        animation-iteration-count: 1 !important;
                        transition-duration: 0.01ms !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default About;