'use client';
import React, { useState, useEffect, useRef } from 'react';
import * as Icon from '@phosphor-icons/react/dist/ssr';
import Image from 'next/image';

const Product = () => {
    const [activeTab, setActiveTab] = useState('EduVisual');
    const [isVisible, setIsVisible] = useState(false);
    const [animateHero, setAnimateHero] = useState(false);
    const [animateWork, setAnimateWork] = useState(false);
    const sectionRef = useRef(null);
    const heroRef = useRef(null);
    const workRef = useRef(null);

    // Product tabs configuration
    const productTabs = [
        { id: 'SERP', name: 'SERP', color: 'from-blue-500 to-cyan-500' },
        { id: 'TERP', name: 'TERP', color: 'from-green-500 to-emerald-500' },
        { id: 'QAERP', name: 'QAERP', color: 'from-purple-500 to-pink-500' },
        { id: 'EduCBT', name: 'EduCBT', color: 'from-orange-500 to-red-500' },
        { id: 'EduVisual', name: 'EduVisual', color: 'from-red-500 to-pink-500' }
    ];

    // Recent work projects
    const recentWork = [
        {
            title: 'Movie Recommendation',
            category: 'Machine Learning',
            icon: Icon.Monitor,
            color: 'from-blue-500 to-cyan-500',
            description: 'AI-powered recommendation system for personalized movie suggestions'
        },
        {
            title: 'Customer Segmentation',
            category: 'Data Mining',
            icon: Icon.Users,
            color: 'from-purple-500 to-pink-500',
            description: 'Advanced analytics for customer behavior analysis and segmentation'
        },
        {
            title: 'Data Analysis',
            category: 'Data Science',
            icon: Icon.ChartBar,
            color: 'from-green-500 to-emerald-500',
            description: 'Comprehensive data visualization and business intelligence solutions'
        },
        {
            title: 'Detection Project',
            category: 'Computer Vision',
            icon: Icon.Eye,
            color: 'from-indigo-500 to-blue-500',
            description: 'Real-time object detection and recognition systems'
        },
        {
            title: 'Data Scientist',
            category: 'Analytics',
            icon: Icon.Brain,
            color: 'from-teal-500 to-cyan-500',
            description: 'Professional data science consulting and implementation services'
        },
        {
            title: 'Benefits Research',
            category: 'Research',
            icon: Icon.TrendUp,
            color: 'from-orange-500 to-red-500',
            description: 'Statistical analysis and research methodology for business insights'
        }
    ];

    // Product content based on active tab
    const getProductContent = () => {
        switch(activeTab) {
            case 'EduVisual':
                return {
                    title: 'EDU-VISUAL',
                    subtitle: 'Interactive Learning Platform',
                    description: 'Looking for a professional solution for teaching remote students online? Edu-Visual provides real-time sharing of audio, video, slides, chat, and screen. Students are engaged through sharing of emoji icons, polling, and breakout rooms.',
                    features: [
                        'Real-time audio & video sharing',
                        'Interactive whiteboard tools',
                        'Breakout room functionality',
                        'Emoji reactions & polling',
                        'Screen sharing capabilities',
                        'Chat and messaging system'
                    ],
                    mockupImage: '/images/slider/slider-3.png'
                };
            case 'SERP':
                return {
                    title: 'SERP',
                    subtitle: 'School ERP System',
                    description: 'Comprehensive school management system designed to streamline administrative tasks, student records, and academic processes for educational institutions.',
                    features: [
                        'Student information management',
                        'Academic record tracking',
                        'Fee management system',
                        'Attendance monitoring',
                        'Report generation',
                        'Parent-teacher communication'
                    ],
                    mockupImage: '/images/slider/slider-3.png'
                };
            case 'TERP':
                return {
                    title: 'TERP',
                    subtitle: 'Training ERP Solution',
                    description: 'Advanced training management system for corporate learning and development programs with comprehensive tracking and analytics.',
                    features: [
                        'Training program management',
                        'Progress tracking',
                        'Certification management',
                        'Resource allocation',
                        'Performance analytics',
                        'Multi-format content support'
                    ],
                    mockupImage: '/images/slider/slider-3.png'
                };
            case 'QAERP':
                return {
                    title: 'QAERP',
                    subtitle: 'Quality Assurance ERP',
                    description: 'Quality management system ensuring compliance, process optimization, and continuous improvement across all business operations.',
                    features: [
                        'Quality control processes',
                        'Compliance monitoring',
                        'Audit trail management',
                        'Risk assessment tools',
                        'Performance metrics',
                        'Corrective action tracking'
                    ],
                    mockupImage: '/images/slider/slider-3.png'
                };
            case 'EduCBT':
                return {
                    title: 'EduCBT',
                    subtitle: 'Computer-Based Testing',
                    description: 'Modern computer-based testing platform providing secure, efficient, and comprehensive examination solutions for educational institutions.',
                    features: [
                        'Secure testing environment',
                        'Automated grading system',
                        'Question bank management',
                        'Real-time monitoring',
                        'Result analytics',
                        'Anti-cheating measures'
                    ],
                    mockupImage: '/images/slider/slider-3.png'
                };
            default:
                return getProductContent();
        }
    };

    // Intersection Observer setup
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

        const heroObserver = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTimeout(() => setAnimateHero(true), 200);
                }
            },
            observerOptions
        );

        const workObserver = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTimeout(() => setAnimateWork(true), 300);
                }
            },
            observerOptions
        );

        if (sectionRef.current) mainObserver.observe(sectionRef.current);
        if (heroRef.current) heroObserver.observe(heroRef.current);
        if (workRef.current) workObserver.observe(workRef.current);

        return () => {
            if (sectionRef.current) mainObserver.unobserve(sectionRef.current);
            if (heroRef.current) heroObserver.unobserve(heroRef.current);
            if (workRef.current) workObserver.unobserve(workRef.current);
        };
    }, []);

    const currentProduct = getProductContent();

    return (
        <section className="product-section relative py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-blue-50 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100/30 rounded-full blur-3xl animate-floating"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-100/20 rounded-full blur-3xl animate-floating-delayed"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-to-br from-pink-50/10 to-blue-50/10 rounded-full blur-3xl animate-pulse-slow"></div>
            </div>

            <div className="container mx-auto px-6 lg:px-8" ref={sectionRef}>
                {/* Header Section */}
                <div className={`text-center mb-16 transition-all duration-1000 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}>
                    <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 px-4 py-2 rounded-full text-blue-600 text-sm font-semibold tracking-wider mb-6">
                        <Icon.Package className="text-blue-500" size={16} weight="bold" />
                        OUR PRODUCTS
                    </div>
                    
                    <h2 className="text-4xl lg:text-5xl font-black leading-tight text-gray-900 mb-6">
                        Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-pink-500 animate-gradient-x">Product</span>
                    </h2>

                    {/* Product Tabs */}
                    <div className="flex flex-wrap justify-center gap-4 mb-8">
                        {productTabs.map((tab, index) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-6 py-3 rounded-full font-semibold transition-all duration-500 transform hover:scale-105 hover:shadow-lg ${
                                    activeTab === tab.id
                                        ? `bg-gradient-to-r ${tab.color} text-white shadow-xl scale-105`
                                        : 'bg-white text-gray-600 hover:text-gray-900 border border-gray-200 hover:border-gray-300'
                                } ${isVisible ? 'animate-slide-in-up' : 'opacity-0 translate-y-4'}`}
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                {tab.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Hero Section */}
                <div ref={heroRef} className={`grid lg:grid-cols-2 gap-16 items-center mb-32 transition-all duration-1200 ${
                    animateHero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}>
                    {/* Product Content */}
                    <div className="space-y-8">
                        <div className="space-y-6">
                            <div className={`transition-all duration-800 ${
                                animateHero ? 'animate-slide-in-left' : ''
                            }`}>
                                <h3 className="text-3xl lg:text-4xl font-black text-gray-900 mb-4">
                                    {currentProduct.title}
                                </h3>
                                <h4 className="text-xl text-blue-600 font-semibold mb-6">
                                    {currentProduct.subtitle}
                                </h4>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    {currentProduct.description}
                                </p>
                            </div>
                        </div>

                        {/* Features List */}
                        <div className={`space-y-4 transition-all duration-1000 ${
                            animateHero ? 'animate-slide-up-stagger' : 'opacity-0'
                        }`} style={{ animationDelay: '0.4s' }}>
                            <h5 className="text-lg font-bold text-gray-900 mb-4">Key Features:</h5>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {currentProduct.features.map((feature, index) => (
                                    <div 
                                        key={index}
                                        className={`flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group ${
                                            animateHero ? 'animate-scale-in' : 'opacity-0'
                                        }`}
                                        style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                                    >
                                        <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full group-hover:scale-125 transition-transform duration-300"></div>
                                        <span className="text-gray-700 text-sm font-medium">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* CTA Button */}
                        <div className={`transition-all duration-1200 ${
                            animateHero ? 'animate-slide-up-bounce' : 'opacity-0'
                        }`} style={{ animationDelay: '1s' }}>
                            <button className="group bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-500 flex items-center gap-3 hover:scale-110 hover:shadow-2xl hover:shadow-red-500/30 relative overflow-hidden">
                                <span className="relative z-10">Read More</span>
                                <Icon.ArrowRight className="text-lg group-hover:translate-x-2 transition-transform duration-500 relative z-10" weight="bold" />
                                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out"></div>
                            </button>
                        </div>
                    </div>

                    {/* Product Mockup */}
                    <div className={`relative transition-all duration-1200 ${
                        animateHero ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-12 scale-95'
                    }`}>
                        <div className="relative">
                            {/* Laptop Mockup Container */}
                            <div className="relative bg-gray-900 rounded-t-2xl p-2 shadow-2xl">
                                {/* Laptop Screen Bezel */}
                                <div className="bg-black rounded-t-xl p-1">
                                    {/* Screen Content */}
                                    <div className="aspect-[16/10] bg-white rounded-lg overflow-hidden relative">
                                        {/* Browser Chrome */}
                                        <div className="bg-gray-100 px-4 py-2 flex items-center gap-2 border-b">
                                            <div className="flex gap-2">
                                                <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                                                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                                                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                                            </div>
                                            <div className="flex-1 text-center">
                                                <div className="bg-white rounded px-3 py-1 text-xs text-gray-600 inline-block">
                                                    {currentProduct.title.toLowerCase()}.newinfo.com
                                                </div>
                                            </div>
                                        </div>
                                        
                                        {/* Application Interface */}
                                        <div className="p-6 bg-gradient-to-br from-blue-50 to-white h-full flex items-center justify-center">
                                            <div className="text-center space-y-4">
                                                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl mx-auto flex items-center justify-center">
                                                    <Icon.Monitor className="text-2xl text-white" weight="bold" />
                                                </div>
                                                <h6 className="font-bold text-gray-900">{currentProduct.title}</h6>
                                                <div className="w-32 h-20 bg-gray-100 rounded-lg mx-auto flex items-center justify-center">
                                                    <Icon.Play className="text-2xl text-gray-400" weight="fill" />
                                                </div>
                                                <p className="text-xs text-gray-500">Interactive Learning Interface</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Laptop Base */}
                                <div className="bg-gray-800 h-6 rounded-b-2xl flex items-center justify-center">
                                    <div className="w-16 h-1 bg-gray-600 rounded-full"></div>
                                </div>
                            </div>

                            {/* Floating Elements */}
                            <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full opacity-80 animate-floating-small"></div>
                            <div className="absolute -bottom-6 -left-6 w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-full opacity-70 animate-floating-small-delayed"></div>
                        </div>
                    </div>
                </div>

                {/* Recent Work Section */}
                <div ref={workRef} className="recent-work-section">
                    {/* Section Header */}
                    <div className={`text-center mb-16 transition-all duration-1000 ${
                        animateWork ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}>
                        <div className="flex items-center justify-center gap-2 mb-6">
                            <Icon.Star className="text-orange-500 text-xl animate-pulse-subtle" weight="fill" />
                            <span className="text-orange-500 font-semibold text-sm tracking-wider">RECENT PROJECTS</span>
                        </div>
                        <h3 className="text-3xl lg:text-4xl font-black text-white mb-4">
                            Check Some Of Our Recent Work
                        </h3>
                        <p className="text-gray-300 max-w-2xl mx-auto">
                            Explore our latest projects showcasing innovative solutions across various domains including machine learning, data analysis, and cutting-edge technology implementations.
                        </p>
                    </div>

                    {/* Work Grid */}
                    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1200 ${
                        animateWork ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                    }`}>
                        {recentWork.map((project, index) => {
                            const IconComponent = project.icon;
                            return (
                                <div 
                                    key={index}
                                    className={`work-card bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group ${
                                        animateWork ? 'animate-scale-in' : 'opacity-0'
                                    }`}
                                    style={{ animationDelay: `${index * 150}ms` }}
                                >
                                    {/* Project Icon */}
                                    <div className={`icon-wrapper mb-6 inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${project.color} rounded-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg`}>
                                        <IconComponent className="text-2xl text-white" weight="bold" />
                                    </div>
                                    
                                    {/* Project Title */}
                                    <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                                        {project.title}
                                    </h4>
                                    
                                    {/* Project Category */}
                                    <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${project.color} bg-opacity-10 px-3 py-1 rounded-full mb-4`}>
                                        <div className={`w-2 h-2 bg-gradient-to-r ${project.color} rounded-full`}></div>
                                        <span className="text-sm font-medium text-gray-700">{project.category}</span>
                                    </div>
                                    
                                    {/* Project Description */}
                                    <p className="text-gray-600 text-sm leading-relaxed mb-6">
                                        {project.description}
                                    </p>
                                    
                                    {/* View Project Link */}
                                    <button className="group/btn flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold text-sm transition-all duration-300">
                                        <span>View Project</span>
                                        <Icon.ArrowRight className="text-sm group-hover/btn:translate-x-1 transition-transform duration-300" weight="bold" />
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Dark Background for Recent Work Section */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 opacity-0 transition-opacity duration-1000"
                 style={{ 
                     opacity: animateWork ? 0.95 : 0,
                     top: workRef.current ? `${workRef.current.offsetTop - 100}px` : '0px'
                 }}>
            </div>

            <style jsx>{`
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

                @keyframes slide-in-up {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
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

                @keyframes slide-up-stagger {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes slide-up-bounce {
                    0% {
                        opacity: 0;
                        transform: translateY(40px) scale(0.9);
                    }
                    60% {
                        opacity: 1;
                        transform: translateY(-5px) scale(1.02);
                    }
                    100% {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }

                @keyframes scale-in {
                    0% {
                        opacity: 0;
                        transform: scale(0.8) rotate(-5deg);
                    }
                    50% {
                        opacity: 1;
                        transform: scale(1.05) rotate(2deg);
                    }
                    100% {
                        opacity: 1;
                        transform: scale(1) rotate(0deg);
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

                @keyframes pulse-subtle {
                    0%, 100% {
                        opacity: 1;
                    }
                    50% {
                        opacity: 0.7;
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

                .animate-slide-in-up {
                    animation: slide-in-up 0.8s ease-out forwards;
                }

                .animate-slide-in-left {
                    animation: slide-in-left 0.8s ease-out forwards;
                }

                .animate-slide-up-stagger {
                    animation: slide-up-stagger 0.8s ease-out forwards;
                }

                .animate-slide-up-bounce {
                    animation: slide-up-bounce 1s ease-out forwards;
                }

                .animate-scale-in {
                    animation: scale-in 0.8s ease-out forwards;
                }

                .animate-pulse-slow {
                    animation: pulse-slow 4s ease-in-out infinite;
                }

                .animate-pulse-subtle {
                    animation: pulse-subtle 3s ease-in-out infinite;
                }

                .animate-gradient-x {
                    background-size: 200% 200%;
                    animation: gradient-x 3s ease infinite;
                }

                /* Mobile optimizations */
                @media (max-width: 768px) {
                    .work-card {
                        padding: 1.5rem;
                    }
                    
                    .icon-wrapper {
                        width: 3rem;
                        height: 3rem;
                    }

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

export default Product;