'use client';
import React, { useState, useEffect, useRef } from 'react';
import * as Icon from '@phosphor-icons/react/dist/ssr';

const Service = () => {
    const [visibleSections, setVisibleSections] = useState({});
    const [activeService, setActiveService] = useState(0);
    const sectionRefs = useRef({});

    // Services data with enhanced details
    const services = [
        {
            title: 'Web Development',
            description: 'Custom web applications built with modern frameworks and cutting-edge technologies.',
            icon: Icon.Code,
            color: 'from-blue-500 to-cyan-500',
            features: ['React & Next.js', 'HTML, CSS, Bootstrap',  'Laravel Backend', 'Database Design', 'API Integration'],
            stats: { projects: '150+', satisfaction: '99%', time: '30 Days' }
        },
        {
            title: 'IT Consulting',
            description: 'Strategic technology consulting to optimize your business operations and growth.',
            icon: Icon.Lightbulb,
            color: 'from-cyan-500 to-blue-600',
            features: ['Tech Strategy', 'System Architecture', 'Digital Transformation', 'Security Audit'],
            stats: { projects: '200+', satisfaction: '98%', time: '15 Days' }
        },
        {
            title: 'Mobile App Development',
            description: 'Native and cross-platform mobile applications for iOS and Android devices.',
            icon: Icon.DeviceMobile,
            color: 'from-blue-600 to-indigo-500',
            features: ['iOS & Android', 'React Native', 'UI/UX Design', 'App Store Optimization'],
            stats: { projects: '80+', satisfaction: '97%', time: '45 Days' }
        },
        {
            title: 'Digital Marketing',
            description: 'Comprehensive digital marketing strategies to grow your online presence.',
            icon: Icon.ChartLineUp,
            color: 'from-indigo-500 to-purple-500',
            features: ['SEO Optimization', 'Social Media', 'Content Strategy', 'Analytics'],
            stats: { projects: '300+', satisfaction: '96%', time: '20 Days' }
        },
        {
            title: 'Training',
            description: 'Professional training programs to upskill your team with latest technologies.',
            icon: Icon.GraduationCap,
            color: 'from-purple-500 to-pink-500',
            features: ['Technical Workshops', 'Certification Programs', 'Online Courses', 'Team Training'],
            stats: { projects: '500+', satisfaction: '98%', time: '10 Days' }
        },
        {
            title: 'Help & Support',
            description: '24/7 technical support and maintenance services for all your digital needs.',
            icon: Icon.Headset,
            color: 'from-pink-500 to-red-500',
            features: ['24/7 Support', 'System Maintenance', 'Bug Fixes', 'Performance Optimization'],
            stats: { projects: '1000+', satisfaction: '99%', time: '24 Hours' }
        }
    ];

    // Intersection Observer for animations
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setVisibleSections(prev => ({
                            ...prev,
                            [entry.target.dataset.section]: true
                        }));
                    }
                });
            },
            { threshold: 0.1, rootMargin: '-50px 0px' }
        );

        Object.values(sectionRefs.current).forEach(ref => {
            if (ref) observer.observe(ref);
        });

        return () => observer.disconnect();
    }, []);

    // Auto-rotate active service
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveService(prev => (prev + 1) % services.length);
        }, 4000);

        return () => clearInterval(interval);
    }, [services.length]);

    const setRef = (key) => (el) => {
        sectionRefs.current[key] = el;
    };

    return (
        <div className="services-page bg-gradient-to-br from-gray-50 via-blue-50/30 to-white min-h-screen">
            {/* Background Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-float-slow"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-400/8 rounded-full blur-3xl animate-float-reverse"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-50/20 to-cyan-50/20 rounded-full blur-3xl animate-pulse-subtle"></div>
            </div>

            <div className="container mx-auto px-6 py-20 relative z-10">
                
                {/* Hero Section */}
                <section 
                    className={`text-center mb-20 transition-all duration-1000 ${
                        visibleSections.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                    data-section="hero"
                    ref={setRef('hero')}
                >
                    <div className="inline-flex items-center gap-3 bg-blue-50 border border-blue-200 px-6 py-3 rounded-full text-blue-600 text-sm font-bold tracking-wider mb-8 shadow-lg">
                        <Icon.Sparkle className="text-blue-500 animate-pulse-glow" size={18} weight="bold" />
                        OUR SERVICES
                    </div>
                    
                    <h1 className="text-5xl lg:text-7xl font-black leading-tight text-transparent bg-clip-text bg-gradient-to-r from-gray-800 via-blue-600 to-sky-600 mb-6">
                        Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-pink-500 animate-gradient-pulse">Services</span>
                    </h1>
                    
                    <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-12">
                        Offering robust software solutions with latest technological innovations that are easy to use at a low cost of operation and support.
                    </p>
                </section>

                {/* Main Content Grid */}
                <div className="grid lg:grid-cols-2 gap-20 items-center mb-20">
                    
                    {/* Left Side - Interactive Dashboard Mockup */}
                    <div 
                        className={`transition-all duration-1200 ${
                            visibleSections.mockup ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-8 scale-95'
                        }`}
                        data-section="mockup"
                        ref={setRef('mockup')}
                    >
                        <div className="relative">
                            {/* Laptop Frame */}
                            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-t-3xl p-4 shadow-2xl border border-gray-700">
                                {/* Screen */}
                                <div className="bg-gradient-to-br from-blue-100 via-white to-cyan-50 rounded-t-2xl p-1 border border-gray-600">
                                    <div className="aspect-[16/10] bg-white rounded-xl overflow-hidden relative shadow-inner">
                                        
                                        {/* Browser Chrome */}
                                        <div className="bg-gray-50 px-6 py-3 flex items-center gap-3 border-b border-gray-200">
                                            <div className="flex gap-2">
                                                <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse-subtle"></div>
                                                <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse-subtle" style={{animationDelay: '0.2s'}}></div>
                                                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse-subtle" style={{animationDelay: '0.4s'}}></div>
                                            </div>
                                            <div className="flex-1 text-center">
                                                <div className="bg-white rounded-lg px-4 py-2 text-xs text-gray-600 inline-block shadow-sm border">
                                                    analytics.dashboard.com
                                                </div>
                                            </div>
                                        </div>
                                        
                                        {/* Dashboard Content */}
                                        <div className="p-8 h-full bg-gradient-to-br from-blue-50 via-white to-cyan-50 relative overflow-hidden">
                                            
                                            {/* Animated Charts */}
                                            <div className="grid grid-cols-2 gap-6 mb-6">
                                                {/* Donut Chart */}
                                                <div className="bg-white rounded-2xl p-4 shadow-lg border border-blue-100">
                                                    <div className="w-16 h-16 mx-auto mb-3 relative">
                                                        <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 64 64">
                                                            <circle cx="32" cy="32" r="26" fill="none" stroke="#e5e7eb" strokeWidth="4"/>
                                                            <circle 
                                                                cx="32" cy="32" r="26" fill="none" 
                                                                stroke="url(#gradient1)" strokeWidth="4"
                                                                strokeDasharray="163" strokeDashoffset="40"
                                                                className="animate-draw-circle"
                                                            />
                                                            <defs>
                                                                <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                                                                    <stop offset="0%" stopColor="#3b82f6"/>
                                                                    <stop offset="100%" stopColor="#06b6d4"/>
                                                                </linearGradient>
                                                            </defs>
                                                        </svg>
                                                        <div className="absolute inset-0 flex items-center justify-center">
                                                            <span className="text-xs font-bold text-blue-600">75%</span>
                                                        </div>
                                                    </div>
                                                    <div className="text-center">
                                                        <div className="text-xs text-gray-500">Performance</div>
                                                    </div>
                                                </div>
                                                
                                                {/* Stats Card */}
                                                <div className="bg-white rounded-2xl p-4 shadow-lg border border-blue-100">
                                                    <div className="text-center">
                                                        <div className="text-2xl font-black text-blue-600 mb-1 animate-count-up">451858</div>
                                                        <div className="text-xs text-gray-500">Total Users</div>
                                                        <div className="flex justify-center mt-2">
                                                            {[...Array(8)].map((_, i) => {
                                                                // Use deterministic heights based on index to prevent hydration mismatch
                                                                const heights = [15, 22, 18, 28, 12, 25, 16, 20];
                                                                return (
                                                                    <div
                                                                        key={i}
                                                                        className="w-1 bg-gradient-to-t from-blue-400 to-cyan-400 mx-0.5 rounded-full animate-bar-grow"
                                                                        style={{
                                                                            height: `${heights[i]}px`,
                                                                            animationDelay: `${i * 0.1}s`
                                                                        }}
                                                                    />
                                                                );
                                                            })}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            {/* Bottom Section */}
                                            <div className="grid grid-cols-3 gap-4">
                                                {/* Bar Chart */}
                                                <div className="col-span-2 bg-white rounded-2xl p-4 shadow-lg border border-blue-100">
                                                    <div className="flex justify-end mb-3">
                                                        {[...Array(6)].map((_, i) => {
                                                            // Use deterministic heights based on index
                                                            const heights = [35, 25, 42, 28, 38, 32];
                                                            return (
                                                                <div
                                                                    key={i}
                                                                    className="w-3 bg-gradient-to-t from-blue-500 to-cyan-400 mx-1 rounded-t animate-bar-grow"
                                                                    style={{
                                                                        height: `${heights[i]}px`,
                                                                        animationDelay: `${i * 0.2}s`
                                                                    }}
                                                                />
                                                            );
                                                        })}
                                                    </div>
                                                    <div className="h-8 bg-gradient-to-r from-blue-100 to-cyan-100 rounded animate-pulse-subtle"></div>
                                                </div>
                                                
                                                {/* Mini Chart */}
                                                <div className="bg-white rounded-2xl p-4 shadow-lg border border-blue-100 flex items-center justify-center">
                                                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full animate-pulse-glow flex items-center justify-center">
                                                        <Icon.TrendUp className="text-white text-sm" weight="bold" />
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            {/* Floating Elements */}
                                            <div className="absolute top-4 right-4 w-6 h-6 bg-blue-400/20 rounded-full animate-float-small"></div>
                                            <div className="absolute bottom-8 left-8 w-4 h-4 bg-cyan-400/30 rounded-full animate-float-reverse"></div>
                                            
                                            {/* Character */}
                                            <div className="absolute bottom-4 right-12">
                                                <div className="w-12 h-16 bg-gradient-to-b from-blue-600 to-blue-700 rounded-full relative animate-float-subtle">
                                                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-blue-800 rounded-full"></div>
                                                    <div className="absolute top-6 left-1/2 -translate-x-1/2 w-6 h-1 bg-blue-500 rounded animate-pulse"></div>
                                                    <div className="absolute -right-3 top-4 w-6 h-1 bg-blue-400 rounded-full animate-wave"></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Laptop Base */}
                                <div className="bg-gradient-to-r from-gray-700 via-gray-800 to-gray-700 h-6 rounded-b-3xl flex items-center justify-center">
                                    <div className="w-16 h-1 bg-gray-600 rounded-full"></div>
                                </div>
                            </div>
                            
                            {/* Floating Elements Around Laptop */}
                            <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl opacity-80 animate-float-complex shadow-xl">
                                <div className="w-full h-full flex items-center justify-center">
                                    <Icon.Sparkle className="text-white text-sm animate-pulse-glow" weight="bold" />
                                </div>
                            </div>
                            <div className="absolute -bottom-6 -left-6 w-6 h-6 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl opacity-70 animate-bounce-small shadow-lg">
                                <div className="w-full h-full flex items-center justify-center">
                                    <Icon.Lightning className="text-white text-xs" weight="bold" />
                                </div>
                            </div>
                            <div className="absolute top-1/3 -left-3 w-4 h-4 bg-blue-400/60 rounded-full animate-pulse-glow shadow-md"></div>
                            <div className="absolute bottom-1/4 -right-2 w-3 h-3 bg-cyan-400/70 rounded-full animate-float-small shadow-sm"></div>
                        </div>
                    </div>

                    {/* Right Side - Services List */}
                    <div 
                        className={`transition-all duration-1000 ${
                            visibleSections.services ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                        data-section="services"
                        ref={setRef('services')}
                    >
                        <div className="grid gap-4">
                            {services.map((service, index) => {
                                const IconComponent = service.icon;
                                const isActive = index === activeService;
                                
                                return (
                                    <div
                                        key={index}
                                        className={`group flex items-center gap-4 p-6 bg-white/80 backdrop-blur-sm border-2 rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-xl cursor-pointer ${
                                            isActive 
                                                ? `border-blue-300 shadow-xl shadow-blue-500/20 bg-gradient-to-r from-blue-50/80 to-cyan-50/80` 
                                                : 'border-blue-100 hover:border-blue-200 shadow-lg'
                                        }`}
                                        onClick={() => setActiveService(index)}
                                        style={{ animationDelay: `${index * 100}ms` }}
                                    >
                                        <div className={`p-3 rounded-2xl shadow-lg transition-all duration-500 ${
                                            isActive 
                                                ? `bg-gradient-to-br ${service.color} scale-110 rotate-6` 
                                                : 'bg-blue-100 group-hover:bg-blue-200 group-hover:scale-110'
                                        }`}>
                                            <IconComponent 
                                                className={`text-2xl transition-all duration-300 ${
                                                    isActive ? 'text-white animate-pulse-glow' : 'text-blue-600'
                                                }`} 
                                                weight="bold" 
                                            />
                                        </div>
                                        
                                        <div className="flex-1">
                                            <h3 className={`text-xl font-bold mb-1 transition-colors duration-300 ${
                                                isActive ? 'text-blue-700' : 'text-gray-800 group-hover:text-blue-600'
                                            }`}>
                                                {service.title}
                                            </h3>
                                            <p className="text-gray-600 text-sm leading-relaxed">
                                                {service.description}
                                            </p>
                                        </div>
                                        
                                        <div className={`p-2 rounded-xl transition-all duration-300 ${
                                            isActive ? 'bg-blue-500/20' : 'bg-gray-100 group-hover:bg-blue-100'
                                        }`}>
                                            <Icon.ArrowRight 
                                                className={`text-lg transition-all duration-300 ${
                                                    isActive 
                                                        ? 'text-blue-600 translate-x-1 scale-110' 
                                                        : 'text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1'
                                                }`} 
                                                weight="bold" 
                                            />
                                        </div>
                                        
                                        {/* Active indicator */}
                                        {isActive && (
                                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-r animate-pulse-glow"></div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Service Details Section */}
                <section 
                    className={`transition-all duration-1000 ${
                        visibleSections.details ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                    data-section="details"
                    ref={setRef('details')}
                >
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className={`transition-all duration-700 ${
                                index === activeService ? 'opacity-100 scale-100' : 'opacity-0 scale-95 absolute'
                            }`}
                        >
                            {index === activeService && (
                                <div className="bg-white/80 backdrop-blur-xl border-2 border-blue-100 rounded-3xl p-8 shadow-2xl shadow-blue-500/10 relative overflow-hidden">
                                    
                                    {/* Background Effects */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-cyan-50/20 rounded-3xl"></div>
                                    <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${service.color} opacity-10 rounded-full blur-3xl animate-pulse-subtle`}></div>
                                    
                                    <div className="relative z-10">
                                        <div className="grid md:grid-cols-3 gap-8 mb-8">
                                            {/* Service Header */}
                                            <div className="md:col-span-3 text-center mb-8">
                                                <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${service.color} rounded-3xl shadow-xl shadow-blue-500/30 mb-6 animate-float-subtle`}>
                                                    <service.icon className="text-3xl text-white animate-pulse-glow" weight="bold" />
                                                </div>
                                                <h2 className="text-3xl font-black text-gray-800 mb-4">{service.title}</h2>
                                                <p className="text-lg text-gray-600 max-w-2xl mx-auto">{service.description}</p>
                                            </div>
                                            
                                            {/* Features */}
                                            <div>
                                                <h4 className="text-lg font-bold text-gray-800 mb-4">Key Features</h4>
                                                <div className="space-y-3">
                                                    {service.features.map((feature, idx) => (
                                                        <div key={idx} className="flex items-center gap-3 animate-slide-in-left" style={{animationDelay: `${idx * 100}ms`}}>
                                                            <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full animate-pulse-glow"></div>
                                                            <span className="text-gray-700 font-medium">{feature}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                            
                                            {/* Stats */}
                                            <div>
                                                <h4 className="text-lg font-bold text-gray-800 mb-4">Our Track Record</h4>
                                                <div className="space-y-4">
                                                    {Object.entries(service.stats).map(([key, value], idx) => (
                                                        <div key={key} className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-4 animate-scale-in-bounce" style={{animationDelay: `${idx * 150}ms`}}>
                                                            <div className="text-2xl font-black text-blue-600 mb-1">{value}</div>
                                                            <div className="text-sm text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                            
                                            {/* CTA */}
                                            <div className="flex flex-col justify-center">
                                                <button className="group bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700 hover:from-blue-500 hover:via-cyan-400 hover:to-blue-600 text-white px-8 py-4 rounded-2xl font-bold transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/40 relative overflow-hidden">
                                                    <div className="flex items-center justify-center gap-3 relative z-10">
                                                        <span>Get Started</span>
                                                        <Icon.ArrowRight className="text-lg group-hover:translate-x-2 group-hover:scale-110 transition-all duration-300" weight="bold" />
                                                    </div>
                                                    
                                                    {/* Button Effects */}
                                                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                                                    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out"></div>
                                                </button>
                                                
                                                <div className="mt-4 text-center">
                                                    <span className="text-sm text-gray-500">Starting from </span>
                                                    <span className="text-lg font-bold text-blue-600">$999</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </section>

                {/* Bottom CTA Section */}
                <section 
                    className={`text-center mt-20 transition-all duration-1000 ${
                        visibleSections.cta ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                    data-section="cta"
                    ref={setRef('cta')}
                >
                    <div className="bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700 rounded-3xl p-12 text-white relative overflow-hidden shadow-2xl">
                        {/* Background Effects */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-cyan-400/10 to-blue-600/20 animate-pulse-subtle"></div>
                        <div className="absolute -top-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-float-slow"></div>
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl animate-float-reverse"></div>
                        
                        <div className="relative z-10">
                            <h2 className="text-4xl font-black mb-6">Ready to Transform Your Business?</h2>
                            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                                Let's discuss how our services can help you achieve your goals and drive growth.
                            </p>
                            
                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                <button className="group bg-white text-blue-600 px-10 py-4 rounded-2xl font-bold hover:bg-blue-50 transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center gap-3">
                                    <Icon.ChatCircle className="text-xl group-hover:scale-110 transition-transform duration-300" weight="bold" />
                                    <span>Start Free Consultation</span>
                                </button>
                                
                                <button className="group border-2 border-white/30 text-white px-10 py-4 rounded-2xl font-bold hover:border-white hover:bg-white/10 transition-all duration-300 hover:scale-105 flex items-center gap-3">
                                    <Icon.Phone className="text-xl group-hover:scale-110 transition-transform duration-300" weight="bold" />
                                    <span>Call +123 456 789</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            {/* Advanced CSS Animations */}
            <style jsx>{`
                @keyframes float-slow {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-20px) rotate(5deg); }
                }

                @keyframes float-reverse {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-15px) rotate(-3deg); }
                }

                @keyframes float-subtle {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-8px); }
                }

                @keyframes float-small {
                    0%, 100% { transform: translateY(0px) scale(1); }
                    50% { transform: translateY(-12px) scale(1.05); }
                }

                @keyframes float-complex {
                    0% { transform: translateY(0px) rotate(0deg) scale(1); }
                    33% { transform: translateY(-8px) rotate(5deg) scale(1.05); }
                    66% { transform: translateY(-4px) rotate(-3deg) scale(0.98); }
                    100% { transform: translateY(0px) rotate(0deg) scale(1); }
                }

                @keyframes bounce-small {
                    0%, 100% { transform: translateY(0px) scale(1); }
                    50% { transform: translateY(-10px) scale(1.1); }
                }

                @keyframes pulse-glow {
                    0%, 100% { opacity: 1; filter: brightness(1); }
                    50% { opacity: 0.8; filter: brightness(1.3); }
                }

                @keyframes pulse-subtle {
                    0%, 100% { opacity: 0.8; transform: scale(1); }
                    50% { opacity: 1; transform: scale(1.02); }
                }

                @keyframes gradient-pulse {
                    0%, 100% { background-position: 0% 50%; filter: hue-rotate(0deg); }
                    50% { background-position: 100% 50%; filter: hue-rotate(15deg); }
                }

                @keyframes draw-circle {
                    0% { stroke-dashoffset: 163; }
                    100% { stroke-dashoffset: 40; }
                }

                @keyframes count-up {
                    0% { transform: translateY(20px); opacity: 0; }
                    100% { transform: translateY(0); opacity: 1; }
                }

                @keyframes bar-grow {
                    0% { height: 0; opacity: 0; }
                    100% { opacity: 1; }
                }

                @keyframes wave {
                    0%, 100% { transform: translateX(0px) rotate(0deg); }
                    50% { transform: translateX(4px) rotate(10deg); }
                }

                @keyframes slide-in-left {
                    0% { opacity: 0; transform: translateX(-20px); }
                    100% { opacity: 1; transform: translateX(0); }
                }

                @keyframes scale-in-bounce {
                    0% { opacity: 0; transform: scale(0.8); }
                    60% { opacity: 1; transform: scale(1.05); }
                    100% { opacity: 1; transform: scale(1); }
                }

                /* Animation Classes */
                .animate-float-slow { animation: float-slow 8s ease-in-out infinite; }
                .animate-float-reverse { animation: float-reverse 10s ease-in-out infinite; animation-delay: 2s; }
                .animate-float-subtle { animation: float-subtle 6s ease-in-out infinite; }
                .animate-float-small { animation: float-small 4s ease-in-out infinite; }
                .animate-float-complex { animation: float-complex 7s ease-in-out infinite; }
                .animate-bounce-small { animation: bounce-small 3s ease-in-out infinite; }
                .animate-pulse-glow { animation: pulse-glow 3s ease-in-out infinite; }
                .animate-pulse-subtle { animation: pulse-subtle 4s ease-in-out infinite; }
                .animate-gradient-pulse { 
                    background-size: 200% 200%;
                    animation: gradient-pulse 3s ease infinite;
                }
                .animate-draw-circle { animation: draw-circle 2s ease-out forwards; }
                .animate-count-up { animation: count-up 1s ease-out forwards; }
                .animate-bar-grow { animation: bar-grow 1.5s ease-out forwards; }
                .animate-wave { animation: wave 2s ease-in-out infinite; }
                .animate-slide-in-left { animation: slide-in-left 0.6s ease-out forwards; }
                .animate-scale-in-bounce { animation: scale-in-bounce 0.8s ease-out forwards; }

                /* Performance Optimizations */
                .services-page * {
                    will-change: transform;
                    backface-visibility: hidden;
                }

                /* Mobile Responsive Adjustments */
                @media (max-width: 768px) {
                    .animate-float-complex,
                    .animate-float-slow,
                    .animate-float-reverse {
                        animation-duration: 4s;
                    }
                }

                /* Accessibility */
                @media (prefers-reduced-motion: reduce) {
                    * {
                        animation-duration: 0.01ms !important;
                        animation-iteration-count: 1 !important;
                        transition-duration: 0.01ms !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default Service;