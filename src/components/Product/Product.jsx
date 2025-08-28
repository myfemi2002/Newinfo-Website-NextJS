'use client';
import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import * as Icon from '@phosphor-icons/react/dist/ssr';

const Product = () => {
    // State management
    const [activeTab, setActiveTab] = useState('EduVisual');
    const [visibilityState, setVisibilityState] = useState({
        main: false,
        hero: false,
        work: false
    });
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    // Refs for intersection observer
    const sectionRef = useRef(null);
    const heroRef = useRef(null);
    const workRef = useRef(null);

    // Mouse tracking for interactive effects
    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };
        
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Enhanced product tabs with more details
    const productTabs = useMemo(() => [
        { 
            id: 'SERP', 
            name: 'SERP', 
            color: 'from-blue-500 via-sky-500 to-blue-600',
            icon: Icon.GraduationCap,
            description: 'School ERP System'
        },
        { 
            id: 'TERP', 
            name: 'TERP', 
            color: 'from-blue-600 via-blue-500 to-sky-500',
            icon: Icon.Users,
            description: 'Training ERP Solution'
        },
        { 
            id: 'QAERP', 
            name: 'QAERP', 
            color: 'from-sky-500 via-blue-600 to-blue-700',
            icon: Icon.Shield,
            description: 'Quality Assurance ERP'
        },
        { 
            id: 'EduCBT', 
            name: 'EduCBT', 
            color: 'from-blue-700 via-sky-600 to-blue-500',
            icon: Icon.Monitor,
            description: 'Computer-Based Testing'
        },
        { 
            id: 'EduVisual', 
            name: 'EduVisual', 
            color: 'from-sky-600 via-blue-600 to-sky-700',
            icon: Icon.Video,
            description: 'Interactive Learning Platform'
        }
    ], []);

    // Updated recent projects with enhanced details
    const recentProjects = useMemo(() => [
        {
            title: 'Quiz & Examination Software',
            category: 'Education Technology',
            icon: Icon.Question,
            color: 'from-blue-500 via-cyan-400 to-teal-500',
            description: 'Advanced assessment platform with AI-powered question generation and real-time proctoring',
            tags: ['AI-Powered', 'Real-time', 'Secure'],
            stats: '50K+ Users'
        },
        {
            title: 'Audit & Compliance Management',
            category: 'Risk Management',
            icon: Icon.ShieldCheck,
            color: 'from-purple-500 via-violet-400 to-indigo-500',
            description: 'Comprehensive compliance tracking with automated workflows and regulatory reporting',
            tags: ['Automated', 'Regulatory', 'Analytics'],
            stats: '1000+ Audits'
        },
        {
            title: 'Human Resource Management',
            category: 'Enterprise Software',
            icon: Icon.Users,
            color: 'from-green-500 via-emerald-400 to-teal-500',
            description: 'Complete HR suite with payroll, performance tracking, and employee self-service',
            tags: ['Payroll', 'Performance', 'Self-Service'],
            stats: '25K+ Employees'
        },
        {
            title: 'School & Learning Management',
            category: 'Educational Platform',
            icon: Icon.GraduationCap,
            color: 'from-indigo-500 via-blue-400 to-cyan-500',
            description: 'Comprehensive LMS with virtual classrooms and progress analytics',
            tags: ['Virtual Classes', 'Analytics', 'Mobile-First'],
            stats: '100K+ Students'
        },
        {
            title: 'Electronic Medical Records',
            category: 'Healthcare Technology',
            icon: Icon.FirstAidKit,
            color: 'from-teal-500 via-cyan-400 to-blue-500',
            description: 'HIPAA-compliant EMR system with telemedicine integration',
            tags: ['HIPAA', 'Telemedicine', 'Cloud-Based'],
            stats: '10K+ Patients'
        },
        {
            title: 'Anti-Money Laundering System',
            category: 'Financial Compliance',
            icon: Icon.MagnifyingGlass,
            color: 'from-orange-500 via-red-400 to-pink-500',
            description: 'AI-driven AML detection with transaction monitoring and risk scoring',
            tags: ['AI Detection', 'Risk Scoring', 'Real-time'],
            stats: '1M+ Transactions'
        },
        {
            title: 'Accounting & Financial Management',
            category: 'Financial Software',
            icon: Icon.Calculator,
            color: 'from-yellow-500 via-orange-400 to-red-500',
            description: 'Enterprise-grade accounting with automated reconciliation and reporting',
            tags: ['Automated', 'Multi-Currency', 'Reports'],
            stats: '$100M+ Processed'
        },
        {
            title: 'E-Commerce Marketplace',
            category: 'Digital Commerce',
            icon: Icon.Storefront,
            color: 'from-pink-500 via-rose-400 to-red-500',
            description: 'Multi-vendor marketplace with advanced analytics and payment integration',
            tags: ['Multi-vendor', 'Analytics', 'Payments'],
            stats: '50K+ Products'
        },
        {
            title: 'Customer Relationship Management',
            category: 'Sales & Marketing',
            icon: Icon.HandHeart,
            color: 'from-violet-500 via-purple-400 to-pink-500',
            description: 'AI-powered CRM with sales automation and customer journey mapping',
            tags: ['AI-Powered', 'Automation', 'Journey Map'],
            stats: '75K+ Customers'
        },
        {
            title: 'Project & Task Management',
            category: 'Productivity Tools',
            icon: Icon.Kanban,
            color: 'from-emerald-500 via-green-400 to-teal-500',
            description: 'Agile project management with time tracking and resource allocation',
            tags: ['Agile', 'Time Tracking', 'Resources'],
            stats: '5K+ Projects'
        },
        {
            title: 'Inventory & Asset Management',
            category: 'Operations Management',
            icon: Icon.Package,
            color: 'from-blue-500 via-indigo-400 to-purple-500',
            description: 'Real-time inventory tracking with predictive analytics and automation',
            tags: ['Real-time', 'Predictive', 'Automation'],
            stats: '500K+ Items'
        },
        {
            title: 'Donation & Crowdfunding',
            category: 'Social Impact',
            icon: Icon.Heart,
            color: 'from-rose-500 via-pink-400 to-red-500',
            description: 'Transparent fundraising platform with social sharing and impact tracking',
            tags: ['Transparent', 'Social', 'Impact'],
            stats: '$5M+ Raised'
        },
        {
            title: 'P2P Crypto Trading & Escrow',
            category: 'Blockchain Technology',
            icon: Icon.CurrencyCircleDollar,
            color: 'from-amber-500 via-yellow-400 to-orange-500',
            description: 'Secure P2P crypto exchange with smart contract escrow services',
            tags: ['Smart Contracts', 'Escrow', 'Security'],
            stats: '$50M+ Volume'
        },
        {
            title: 'Enterprise Resource Planning',
            category: 'Enterprise Software',
            icon: Icon.Building,
            color: 'from-slate-500 via-gray-400 to-zinc-500',
            description: 'Comprehensive ERP solution with modules for all business processes',
            tags: ['Comprehensive', 'Modular', 'Scalable'],
            stats: '500+ Companies'
        },
        {
            title: 'Document Management & E-Signature',
            category: 'Digital Workflow',
            icon: Icon.FileText,
            color: 'from-cyan-500 via-blue-400 to-indigo-500',
            description: 'Digital document workflow with blockchain-verified e-signatures',
            tags: ['Blockchain', 'Workflow', 'Digital'],
            stats: '1M+ Documents'
        }
    ], []);

    // Product content configuration with enhanced details
    const productContent = useMemo(() => ({
        EduVisual: {
            title: 'EDU-VISUAL',
            subtitle: 'Next-Generation Interactive Learning Platform',
            description: 'Transform education with our cutting-edge platform designed for remote learning excellence. Edu-Visual delivers immersive experiences through real-time collaboration, interactive content, and advanced analytics that engage students like never before.',
            features: [
                'HD Audio & Video Streaming',
                'Interactive Digital Whiteboard',
                'Smart Breakout Rooms',
                'Real-time Polling & Quizzes',
                'Screen Sharing & Recording',
                'AI-Powered Chat Assistant',
                'Progress Analytics Dashboard',
                'Multi-device Synchronization'
            ],
            highlights: ['50K+ Students', '99.9% Uptime', '40+ Countries']
        },
        SERP: {
            title: 'SERP',
            subtitle: 'Comprehensive School ERP System',
            description: 'Revolutionize educational administration with our intelligent school management system. Streamline operations, enhance communication, and boost productivity across all academic and administrative processes.',
            features: [
                'Student Lifecycle Management',
                'Academic Performance Analytics',
                'Automated Fee Collection',
                'Smart Attendance Tracking',
                'Parent-Teacher Communication Hub',
                'Exam & Result Management',
                'Library & Resource Management',
                'Transport & Hostel Management'
            ],
            highlights: ['500+ Schools', '250K+ Students', 'Global Reach']
        },
        TERP: {
            title: 'TERP',
            subtitle: 'Advanced Training ERP Solution',
            description: 'Elevate corporate learning with our comprehensive training management platform. Deliver personalized learning experiences, track progress, and measure ROI with advanced analytics and AI-powered insights.',
            features: [
                'Personalized Learning Paths',
                'Skills Assessment & Gap Analysis',
                'Certification Management',
                'Resource Allocation Optimization',
                'Performance Analytics & ROI',
                'Multi-format Content Support',
                'Social Learning Features',
                'Mobile Learning Platform'
            ],
            highlights: ['1000+ Companies', '100K+ Learners', 'Global Training']
        },
        QAERP: {
            title: 'QAERP',
            subtitle: 'Intelligent Quality Assurance Platform',
            description: 'Ensure excellence with our AI-driven quality management system. Automate compliance processes, predict risks, and maintain the highest standards across all business operations.',
            features: [
                'Automated Quality Control',
                'Risk Prediction & Mitigation',
                'Compliance Monitoring Dashboard',
                'Audit Trail Management',
                'Performance Metrics & KPIs',
                'Corrective Action Workflows',
                'Supplier Quality Management',
                'Document Control System'
            ],
            highlights: ['99.9% Compliance', 'ISO Certified', 'Risk Reduction']
        },
        EduCBT: {
            title: 'EduCBT',
            subtitle: 'Secure Computer-Based Testing Platform',
            description: 'Deliver fair and secure examinations with our advanced CBT platform. Features AI-powered proctoring, adaptive testing, and comprehensive analytics for educational excellence.',
            features: [
                'AI-Powered Proctoring',
                'Adaptive Testing Engine',
                'Secure Browser Technology',
                'Question Bank Management',
                'Real-time Monitoring Dashboard',
                'Automated Grading System',
                'Anti-cheating Measures',
                'Comprehensive Result Analytics'
            ],
            highlights: ['1M+ Exams', 'Zero Breaches', 'AI Security']
        }
    }), []);

    // Get current product content
    const currentProduct = useMemo(() => 
        productContent[activeTab] || productContent.EduVisual, 
        [activeTab, productContent]
    );

    // Optimized intersection observer setup
    const createObserver = useCallback((callback, delay = 0) => {
        const options = {
            threshold: 0.1,
            rootMargin: '-50px 0px'
        };

        return new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                if (delay > 0) {
                    setTimeout(callback, delay);
                } else {
                    callback();
                }
            }
        }, options);
    }, []);

    // Setup intersection observers
    useEffect(() => {
        const observers = [];

        // Main section observer
        const mainObserver = createObserver(() => {
            setVisibilityState(prev => ({ ...prev, main: true }));
        });

        // Hero section observer
        const heroObserver = createObserver(() => {
            setVisibilityState(prev => ({ ...prev, hero: true }));
        }, 200);

        // Work section observer
        const workObserver = createObserver(() => {
            setVisibilityState(prev => ({ ...prev, work: true }));
        }, 300);

        if (sectionRef.current) {
            mainObserver.observe(sectionRef.current);
            observers.push([mainObserver, sectionRef.current]);
        }

        if (heroRef.current) {
            heroObserver.observe(heroRef.current);
            observers.push([heroObserver, heroRef.current]);
        }

        if (workRef.current) {
            workObserver.observe(workRef.current);
            observers.push([workObserver, workRef.current]);
        }

        return () => {
            observers.forEach(([observer, element]) => {
                if (element) observer.unobserve(element);
                observer.disconnect();
            });
        };
    }, [createObserver]);

    // Handle tab change with smooth transition
    const handleTabChange = useCallback((tabId) => {
        setActiveTab(tabId);
    }, []);

    return (
        <section className="product-section relative py-20 lg:py-32 bg-gradient-to-br from-blue-50 via-sky-50 to-blue-100 overflow-hidden">
            {/* Enhanced Background Elements */}
            <EnhancedBackgroundElements mousePosition={mousePosition} />

            <div className="container mx-auto px-6 lg:px-8" ref={sectionRef}>
                {/* Enhanced Header Section */}
                <EnhancedHeaderSection 
                    isVisible={visibilityState.main}
                    productTabs={productTabs}
                    activeTab={activeTab}
                    onTabChange={handleTabChange}
                />

                {/* Enhanced Product Hero Section */}
                <EnhancedProductHero 
                    ref={heroRef}
                    isVisible={visibilityState.hero}
                    product={currentProduct}
                />

                {/* Enhanced Recent Work Section */}
                <EnhancedRecentWork 
                    ref={workRef}
                    isVisible={visibilityState.work}
                    projects={recentProjects}
                />
            </div>

            <EnhancedAnimationStyles />
        </section>
    );
};

// Enhanced Background Elements Component
const EnhancedBackgroundElements = React.memo(({ mousePosition }) => (
    <div className="absolute inset-0 pointer-events-none">
        {/* Animated gradient orbs */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-blue-400/20 via-sky-500/20 to-blue-600/20 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-gradient-to-r from-sky-400/15 via-blue-500/15 to-blue-700/15 rounded-full blur-3xl animate-float-reverse"></div>
        <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-gradient-to-r from-blue-500/25 to-sky-500/25 rounded-full blur-2xl animate-pulse-glow"></div>
        
        {/* Interactive mouse follower */}
        <div 
            className="absolute w-64 h-64 bg-gradient-to-r from-blue-500/10 via-sky-500/10 to-blue-600/10 rounded-full blur-3xl transition-all duration-1000 ease-out animate-pulse-subtle"
            style={{
                left: mousePosition.x - 128,
                top: mousePosition.y - 128,
                transform: 'translate3d(0, 0, 0)'
            }}
        ></div>

        {/* Geometric patterns */}
        <div className="absolute inset-0 opacity-5">
            <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-blue-400 rotate-45 animate-spin-slow"></div>
            <div className="absolute bottom-1/4 right-1/4 w-24 h-24 border-2 border-sky-400 rounded-full animate-bounce-slow"></div>
            <div className="absolute top-3/4 left-3/4 w-16 h-16 bg-gradient-to-br from-blue-500 to-sky-600 rotate-12 animate-float-small"></div>
        </div>

        {/* Particle system effect - fixed positions to prevent hydration errors */}
        <div className="absolute inset-0">
            {[...Array(20)].map((_, i) => {
                // Use deterministic values based on index to prevent hydration mismatch
                const leftPos = (i * 17 + 13) % 100;
                const topPos = (i * 23 + 7) % 100;
                const delay = (i * 0.25) % 5;
                const duration = 3 + (i * 0.2) % 4;
                
                return (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-white/20 rounded-full animate-particle-float"
                        style={{
                            left: `${leftPos}%`,
                            top: `${topPos}%`,
                            animationDelay: `${delay}s`,
                            animationDuration: `${duration}s`
                        }}
                    ></div>
                );
            })}
        </div>
    </div>
));

// Enhanced Header Section Component
const EnhancedHeaderSection = React.memo(({ isVisible, productTabs, activeTab, onTabChange }) => (
    <div className={`text-center mb-20 transition-all duration-1200 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
    }`}>
        <div className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-500/10 via-sky-500/10 to-blue-600/10 backdrop-blur-sm border border-blue-500/30 px-6 py-3 rounded-full text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-600 text-sm font-bold tracking-wider mb-8 shadow-xl">
            <Icon.Sparkle className="text-blue-500 animate-pulse-glow" size={18} weight="bold" />
            OUR INNOVATIVE PRODUCTS
        </div>
        
        <h2 className="text-5xl lg:text-7xl font-black leading-tight text-transparent bg-clip-text bg-gradient-to-r from-gray-800 via-blue-600 to-sky-600 mb-4 animate-gradient-text">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-sky-500 to-blue-700 animate-gradient-pulse">Products</span>
        </h2>
        
        <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-12 leading-relaxed">
            Discover our cutting-edge solutions designed to transform businesses and elevate user experiences across industries.
        </p>

        {/* Enhanced Product Tabs */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
            {productTabs.map((tab, index) => (
                <EnhancedTabButton
                    key={tab.id}
                    tab={tab}
                    isActive={activeTab === tab.id}
                    onClick={() => onTabChange(tab.id)}
                    index={index}
                    isVisible={isVisible}
                />
            ))}
        </div>
    </div>
));

// Enhanced Tab Button Component
const EnhancedTabButton = React.memo(({ tab, isActive, onClick, index, isVisible }) => {
    const IconComponent = tab.icon;
    
    return (
        <button
            onClick={onClick}
            className={`group relative px-8 py-4 rounded-2xl font-bold transition-all duration-700 transform hover:scale-110 hover:rotate-1 ${
                isActive
                    ? `bg-gradient-to-r ${tab.color} text-white shadow-xl shadow-blue-500/30 scale-110 rotate-1`
                    : 'bg-white/90 backdrop-blur-sm text-gray-700 hover:text-gray-900 border border-blue-200 hover:border-blue-300 hover:bg-blue-50'
            } ${isVisible ? 'animate-slide-in-scale' : 'opacity-0 translate-y-8 scale-75'}`}
            style={{ animationDelay: `${index * 150}ms` }}
            aria-pressed={isActive}
        >
            <div className="flex items-center gap-3">
                <IconComponent 
                    className={`text-xl transition-all duration-500 ${
                        isActive ? 'animate-pulse-glow' : 'group-hover:animate-bounce-small'
                    }`} 
                    weight="bold" 
                />
                <div className="text-left">
                    <div className="font-black text-lg">{tab.name}</div>
                    <div className={`text-xs opacity-75 ${isActive ? 'text-white/90' : 'text-gray-400'}`}>
                        {tab.description}
                    </div>
                </div>
            </div>
            
            {/* Enhanced hover effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Active tab glow effect */}
            {isActive && (
                <div className={`absolute -inset-1 bg-gradient-to-r ${tab.color} rounded-2xl opacity-50 blur-lg animate-pulse-glow`}></div>
            )}
        </button>
    );
});

// Enhanced Product Hero Component
const EnhancedProductHero = React.forwardRef(({ isVisible, product }, ref) => (
    <div ref={ref} className={`grid lg:grid-cols-2 gap-20 items-center mb-40 transition-all duration-1500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
    }`}>
        {/* Enhanced Product Content */}
        <EnhancedProductContent product={product} isVisible={isVisible} />
        
        {/* Enhanced Product Mockup */}
        <EnhancedProductMockup product={product} isVisible={isVisible} />
    </div>
));

// Enhanced Product Content Component
const EnhancedProductContent = React.memo(({ product, isVisible }) => (
    <div className="space-y-10">
        <div className={`space-y-8 transition-all duration-1000 ${
            isVisible ? 'animate-slide-in-left' : ''
        }`}>
            <div className="space-y-6">
                <h3 className="text-4xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-blue-600 leading-tight">
                    {product.title}
                </h3>
                <h4 className="text-2xl text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500 font-bold">
                    {product.subtitle}
                </h4>
                <p className="text-xl text-gray-700 leading-relaxed font-light">
                    {product.description}
                </p>
            </div>

            {/* Product Highlights */}
            {product.highlights && (
                <div className="flex flex-wrap gap-4">
                    {product.highlights.map((highlight, index) => (
                        <div 
                            key={index}
                            className={`bg-gradient-to-r from-blue-500/10 to-sky-500/10 backdrop-blur-sm border border-blue-500/20 px-6 py-3 rounded-full text-blue-600 font-bold text-sm shadow-lg transition-all duration-500 hover:scale-105 hover:shadow-xl ${
                                isVisible ? 'animate-scale-in-bounce' : 'opacity-0'
                            }`}
                            style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                        >
                            <Icon.Star className="inline mr-2 text-blue-500" size={16} weight="fill" />
                            {highlight}
                        </div>
                    ))}
                </div>
            )}
        </div>

        {/* Enhanced Features Grid */}
        <EnhancedFeaturesList features={product.features} isVisible={isVisible} />

        {/* Enhanced CTA Button */}
        <EnhancedCTAButton isVisible={isVisible} />
    </div>
));

// Enhanced Features List Component
const EnhancedFeaturesList = React.memo(({ features, isVisible }) => (
    <div className={`space-y-6 transition-all duration-1200 ${
        isVisible ? 'animate-slide-up-stagger' : 'opacity-0'
    }`} style={{ animationDelay: '0.5s' }}>
        <h5 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-blue-600">
            ✨ Key Features
        </h5>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((feature, index) => (
                <EnhancedFeatureItem
                    key={index}
                    feature={feature}
                    index={index}
                    isVisible={isVisible}
                />
            ))}
        </div>
    </div>
));

// Enhanced Feature Item Component
const EnhancedFeatureItem = React.memo(({ feature, index, isVisible }) => (
    <div 
        className={`group flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50/50 to-sky-50/50 backdrop-blur-sm border border-blue-200/50 rounded-2xl hover:border-blue-400/50 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-500 hover:scale-105 hover:-translate-y-1 ${
            isVisible ? 'animate-scale-in-bounce' : 'opacity-0'
        }`}
        style={{ animationDelay: `${0.7 + index * 0.1}s` }}
    >
        <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-sky-500 rounded-full group-hover:scale-150 group-hover:animate-pulse-glow transition-all duration-500 shadow-lg"></div>
        <span className="text-gray-700 font-medium group-hover:text-gray-900 transition-colors duration-300">
            {feature}
        </span>
        <Icon.ArrowRight className="ml-auto text-blue-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-500" size={16} weight="bold" />
    </div>
));

// Enhanced CTA Button Component
const EnhancedCTAButton = React.memo(({ isVisible }) => (
    <div className={`transition-all duration-1500 ${
        isVisible ? 'animate-slide-up-bounce' : 'opacity-0'
    }`} style={{ animationDelay: '1.2s' }}>
        <button className="group relative bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 hover:from-blue-700 hover:via-sky-600 hover:to-blue-800 text-white px-12 py-6 rounded-3xl font-bold text-lg transition-all duration-700 flex items-center gap-4 hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/30 overflow-hidden">
            <span className="relative z-10">Explore Features</span>
            <Icon.ArrowRight className="text-xl group-hover:translate-x-2 group-hover:scale-110 transition-all duration-500 relative z-10" weight="bold" />
            
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-r from-sky-500 via-blue-600 to-sky-700 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            {/* Shimmer effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 ease-out"></div>
            
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 rounded-3xl opacity-50 blur-lg group-hover:opacity-100 group-hover:animate-pulse-glow transition-all duration-700"></div>
        </button>
    </div>
));

// Enhanced Product Mockup Component
const EnhancedProductMockup = React.memo(({ product, isVisible }) => (
    <div className={`relative transition-all duration-1500 ${
        isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-16 scale-90'
    }`}>
        <div className="relative">
            {/* Enhanced Laptop Mockup */}
            <div className="relative bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 rounded-t-3xl p-3 shadow-2xl shadow-purple-500/30 border border-gray-700 animate-float-subtle">
                {/* Enhanced Screen Bezel */}
                <div className="bg-black rounded-t-2xl p-2 border border-gray-600">
                    {/* Enhanced Screen Content */}
                    <div className="aspect-[16/10] bg-gradient-to-br from-slate-100 to-white rounded-xl overflow-hidden relative shadow-inner">
                        {/* Enhanced Browser Chrome */}
                        <div className="bg-gradient-to-r from-gray-100 to-gray-200 px-6 py-3 flex items-center gap-3 border-b border-gray-300 shadow-sm">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 bg-gradient-to-br from-red-400 to-red-500 rounded-full shadow-sm animate-pulse-subtle"></div>
                                <div className="w-3 h-3 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full shadow-sm animate-pulse-subtle" style={{ animationDelay: '0.2s' }}></div>
                                <div className="w-3 h-3 bg-gradient-to-br from-green-400 to-green-500 rounded-full shadow-sm animate-pulse-subtle" style={{ animationDelay: '0.4s' }}></div>
                            </div>
                            <div className="flex-1 text-center">
                                <div className="bg-white rounded-lg px-4 py-2 text-xs text-gray-600 inline-block shadow-sm border border-gray-200 font-medium">
                                    🔒 {product.title.toLowerCase()}.newinfo.com
                                </div>
                            </div>
                        </div>
                        
                        {/* Enhanced Application Interface */}
                        <div className="p-8 bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 h-full flex items-center justify-center relative overflow-hidden">
                            {/* Background patterns */}
                            <div className="absolute inset-0 opacity-10">
                                <div className="absolute top-4 left-4 w-16 h-16 border-2 border-purple-300 rotate-45 animate-spin-slow"></div>
                                <div className="absolute bottom-4 right-4 w-12 h-12 bg-gradient-to-br from-cyan-300 to-blue-300 rounded-full animate-bounce-slow"></div>
                            </div>
                            
                            <div className="text-center space-y-6 relative z-10">
                                <div className="w-24 h-24 bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 rounded-3xl mx-auto flex items-center justify-center shadow-2xl animate-float-small">
                                    <Icon.Monitor className="text-3xl text-white animate-pulse-glow" weight="bold" />
                                </div>
                                <h6 className="font-black text-gray-900 text-lg">{product.title}</h6>
                                <div className="w-40 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl mx-auto flex items-center justify-center shadow-lg border border-gray-300 group hover:shadow-xl transition-all duration-300">
                                    <Icon.Play className="text-3xl text-gray-500 group-hover:text-gray-700 group-hover:scale-110 transition-all duration-300" weight="fill" />
                                </div>
                                <p className="text-sm text-gray-600 font-medium">Interactive Learning Interface</p>
                                
                                {/* Mini feature indicators */}
                                <div className="flex justify-center gap-2 mt-4">
                                    {[1, 2, 3, 4].map((_, i) => (
                                        <div 
                                            key={i}
                                            className="w-2 h-2 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full animate-pulse-glow"
                                            style={{ animationDelay: `${i * 0.2}s` }}
                                        ></div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Enhanced Laptop Base */}
                <div className="bg-gradient-to-r from-gray-800 via-slate-700 to-gray-800 h-8 rounded-b-3xl flex items-center justify-center shadow-lg border-t border-gray-600">
                    <div className="w-20 h-1.5 bg-gradient-to-r from-gray-500 to-gray-600 rounded-full shadow-inner"></div>
                </div>
            </div>

            {/* Enhanced Floating Elements */}
            <EnhancedFloatingElements />
        </div>
    </div>
));

// Enhanced Floating Elements Component
const EnhancedFloatingElements = React.memo(() => (
    <>
        <div className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 rounded-2xl opacity-90 animate-float-complex shadow-2xl shadow-purple-500/50 border border-white/20">
            <div className="w-full h-full flex items-center justify-center">
                <Icon.Sparkle className="text-white text-lg animate-pulse-glow" weight="bold" />
            </div>
        </div>
        <div className="absolute -bottom-8 -left-8 w-12 h-12 bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-500 rounded-xl opacity-80 animate-float-reverse shadow-xl shadow-cyan-500/30 border border-white/20">
            <div className="w-full h-full flex items-center justify-center">
                <Icon.Lightning className="text-white text-sm animate-pulse-glow" weight="bold" />
            </div>
        </div>
        <div className="absolute top-1/3 -left-4 w-8 h-8 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full opacity-70 animate-float-small shadow-lg shadow-pink-500/30"></div>
        <div className="absolute bottom-1/3 -right-4 w-6 h-6 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full opacity-80 animate-bounce-small shadow-lg shadow-green-500/30"></div>
    </>
));

// Enhanced Recent Work Component
const EnhancedRecentWork = React.forwardRef(({ isVisible, projects }, ref) => (
    <div ref={ref} className="recent-work-section relative">
        {/* Clean white background with subtle blue accents */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/30 to-white rounded-3xl backdrop-blur-sm border border-blue-100/50 shadow-2xl"></div>
        
        <div className="relative z-10 py-20">
            {/* Enhanced Section Header */}
            <div className={`text-center mb-20 transition-all duration-1200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
                <div className="flex items-center justify-center gap-3 mb-8">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center animate-pulse-glow">
                        <Icon.Star className="text-white text-sm animate-pulse-glow" weight="fill" />
                    </div>
                    <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent font-black text-lg tracking-wider px-6 py-2 bg-blue-50 rounded-full border border-blue-200 shadow-lg">
                        RECENT PROJECTS
                    </span>
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center animate-pulse-glow">
                        <Icon.Star className="text-white text-sm animate-pulse-glow" weight="fill" />
                    </div>
                </div>
                <h3 className="text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-800 via-blue-600 to-blue-500 mb-6 leading-tight">
                    Our Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400 animate-gradient-pulse">Innovations</span>
                </h3>
                <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                    Explore our portfolio of cutting-edge solutions that have transformed businesses and revolutionized industries worldwide.
                </p>
            </div>

            {/* Enhanced Work Grid */}
            <EnhancedWorkGrid projects={projects} isVisible={isVisible} />
        </div>
    </div>
));

// Enhanced Work Grid Component
const EnhancedWorkGrid = React.memo(({ projects, isVisible }) => (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 transition-all duration-1500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
    }`}>
        {projects.map((project, index) => (
            <EnhancedWorkCard
                key={index}
                project={project}
                index={index}
                isVisible={isVisible}
            />
        ))}
    </div>
));

// Enhanced Work Card Component
const EnhancedWorkCard = React.memo(({ project, index, isVisible }) => {
    const IconComponent = project.icon;
    
    return (
        <div 
            className={`group work-card bg-white border-2 border-blue-100 hover:border-blue-300 rounded-3xl p-8 shadow-xl hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-700 transform hover:scale-105 hover:-translate-y-6 relative overflow-hidden ${
                isVisible ? 'animate-scale-in-complex' : 'opacity-0'
            }`}
            style={{ animationDelay: `${index * 100}ms` }}
        >
            {/* Card background effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-blue-100/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl"></div>
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-400/20 via-blue-500/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl blur-xl"></div>
            
            {/* Animated border glow */}
            <div className="absolute inset-0 rounded-3xl">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 opacity-0 group-hover:opacity-30 transition-opacity duration-700 animate-pulse-glow"></div>
            </div>
            
            <div className="relative z-10">
                {/* Enhanced Project Icon */}
                <div className={`icon-wrapper mb-8 inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${project.color} rounded-3xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-700 shadow-xl hover:shadow-blue-500/30 relative overflow-hidden`}>
                    <IconComponent className="text-3xl text-white relative z-10" weight="bold" />
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    
                    {/* Icon glow effect */}
                    <div className="absolute -inset-1 bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl opacity-50 blur-lg group-hover:opacity-100 group-hover:animate-pulse-glow transition-all duration-700"></div>
                </div>
                
                {/* Enhanced Project Title */}
                <h4 className="text-2xl font-black text-gray-800 mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-blue-500 transition-all duration-500">
                    {project.title}
                </h4>
                
                {/* Enhanced Project Category & Stats */}
                <div className="flex items-center justify-between mb-6">
                    <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${project.color} bg-opacity-10 backdrop-blur-sm px-4 py-2 rounded-xl border border-blue-200 shadow-sm`}>
                        <div className={`w-2 h-2 bg-gradient-to-r ${project.color} rounded-full animate-pulse-glow`}></div>
                        <span className="text-sm font-bold text-gray-700">{project.category}</span>
                    </div>
                    {project.stats && (
                        <div className="text-xs font-bold text-blue-600 bg-blue-50 border border-blue-200 px-3 py-1 rounded-lg shadow-sm">
                            {project.stats}
                        </div>
                    )}
                </div>
                
                {/* Enhanced Project Description */}
                <p className="text-gray-600 text-sm leading-relaxed mb-6 group-hover:text-gray-700 transition-colors duration-500">
                    {project.description}
                </p>
                
                {/* Enhanced Tags */}
                {project.tags && (
                    <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.map((tag, tagIndex) => (
                            <span 
                                key={tagIndex}
                                className="text-xs font-semibold bg-blue-50 text-blue-700 px-3 py-1 rounded-lg border border-blue-200 hover:border-blue-300 hover:bg-blue-100 hover:text-blue-800 transition-all duration-300 shadow-sm"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                )}
                
                {/* Enhanced View Project Link */}
                <button className="group/btn w-full flex items-center justify-center gap-3 text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 font-bold text-sm transition-all duration-500 py-4 px-6 rounded-xl shadow-lg hover:shadow-xl hover:shadow-blue-500/30 hover:scale-105 relative overflow-hidden">
                    <span className="relative z-10">Explore Project</span>
                    <Icon.ArrowRight className="text-sm group-hover/btn:translate-x-2 group-hover/btn:scale-110 transition-all duration-500 relative z-10" weight="bold" />
                    
                    {/* Button shimmer effect */}
                    <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out"></div>
                </button>
            </div>
            
            {/* Enhanced floating particles for each card */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(5)].map((_, i) => {
                    const leftPos = 15 + (index * 11 + i * 18) % 70;
                    const topPos = 15 + (index * 13 + i * 22) % 70;
                    const delay = (index * 0.2 + i * 0.4) % 3;
                    const duration = 3 + (index * 0.1 + i * 0.2) % 3;
                    
                    return (
                        <div
                            key={i}
                            className="absolute w-1 h-1 bg-blue-400/60 rounded-full opacity-0 group-hover:opacity-100 animate-particle-float-card"
                            style={{
                                left: `${leftPos}%`,
                                top: `${topPos}%`,
                                animationDelay: `${delay}s`,
                                animationDuration: `${duration}s`
                            }}
                        ></div>
                    );
                })}
            </div>
            
            {/* Corner accent animations */}
            <div className="absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-500"></div>
            <div className="absolute bottom-4 left-4 w-1.5 h-1.5 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-700"></div>
        </div>
    );
});

// Enhanced Animation Styles Component
const EnhancedAnimationStyles = React.memo(() => (
    <style jsx>{`
        @keyframes float-slow {
            0%, 100% {
                transform: translateY(0px) rotate(0deg);
            }
            50% {
                transform: translateY(-30px) rotate(5deg);
            }
        }

        @keyframes float-reverse {
            0%, 100% {
                transform: translateY(0px) rotate(0deg);
            }
            50% {
                transform: translateY(-25px) rotate(-3deg);
            }
        }

        @keyframes float-subtle {
            0%, 100% {
                transform: translateY(0px);
            }
            50% {
                transform: translateY(-5px);
            }
        }

        @keyframes float-small {
            0%, 100% {
                transform: translateY(0px) rotate(0deg);
            }
            50% {
                transform: translateY(-12px) rotate(5deg);
            }
        }

        @keyframes float-complex {
            0% {
                transform: translateY(0px) rotate(0deg) scale(1);
            }
            33% {
                transform: translateY(-8px) rotate(5deg) scale(1.05);
            }
            66% {
                transform: translateY(-4px) rotate(-3deg) scale(0.98);
            }
            100% {
                transform: translateY(0px) rotate(0deg) scale(1);
            }
        }

        @keyframes bounce-slow {
            0%, 100% {
                transform: translateY(0px);
            }
            50% {
                transform: translateY(-15px);
            }
        }

        @keyframes bounce-small {
            0%, 100% {
                transform: translateY(0px) scale(1);
            }
            50% {
                transform: translateY(-5px) scale(1.1);
            }
        }

        @keyframes spin-slow {
            from {
                transform: rotate(0deg);
            }
            to {
                transform: rotate(360deg);
            }
        }

        @keyframes pulse-glow {
            0%, 100% {
                opacity: 1;
                filter: brightness(1);
            }
            50% {
                opacity: 0.8;
                filter: brightness(1.2);
            }
        }

        @keyframes pulse-subtle {
            0%, 100% {
                opacity: 1;
                transform: scale(1);
            }
            50% {
                opacity: 0.8;
                transform: scale(1.02);
            }
        }

        @keyframes slide-in-scale {
            0% {
                opacity: 0;
                transform: translateY(40px) scale(0.8);
            }
            60% {
                opacity: 1;
                transform: translateY(-5px) scale(1.05);
            }
            100% {
                opacity: 1;
                transform: translateY(0px) scale(1);
            }
        }

        @keyframes slide-in-left {
            0% {
                opacity: 0;
                transform: translateX(-50px) rotate(-5deg);
            }
            100% {
                opacity: 1;
                transform: translateX(0px) rotate(0deg);
            }
        }

        @keyframes slide-up-stagger {
            0% {
                opacity: 0;
                transform: translateY(30px);
            }
            100% {
                opacity: 1;
                transform: translateY(0px);
            }
        }

        @keyframes slide-up-bounce {
            0% {
                opacity: 0;
                transform: translateY(60px) scale(0.8);
            }
            60% {
                opacity: 1;
                transform: translateY(-10px) scale(1.1);
            }
            100% {
                opacity: 1;
                transform: translateY(0px) scale(1);
            }
        }

        @keyframes scale-in-bounce {
            0% {
                opacity: 0;
                transform: scale(0.5) rotate(-10deg);
            }
            60% {
                opacity: 1;
                transform: scale(1.1) rotate(5deg);
            }
            100% {
                opacity: 1;
                transform: scale(1) rotate(0deg);
            }
        }

        @keyframes scale-in-complex {
            0% {
                opacity: 0;
                transform: scale(0.7) rotate(-10deg) translateY(30px);
            }
            50% {
                opacity: 0.8;
                transform: scale(1.05) rotate(5deg) translateY(-5px);
            }
            100% {
                opacity: 1;
                transform: scale(1) rotate(0deg) translateY(0px);
            }
        }

        @keyframes gradient-text {
            0%, 100% {
                background-position: 0% 50%;
            }
            50% {
                background-position: 100% 50%;
            }
        }

        @keyframes gradient-pulse {
            0%, 100% {
                background-position: 0% 50%;
                filter: hue-rotate(0deg);
            }
            50% {
                background-position: 100% 50%;
                filter: hue-rotate(45deg);
            }
        }

        @keyframes particle-float {
            0% {
                transform: translateY(0px) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100px) rotate(180deg);
                opacity: 0;
            }
        }

        @keyframes particle-float-card {
            0% {
                transform: translateY(0px) rotate(0deg);
                opacity: 0;
            }
            20% {
                opacity: 1;
            }
            80% {
                opacity: 1;
            }
            100% {
                transform: translateY(-30px) rotate(90deg);
                opacity: 0;
            }
        }

        /* Animation classes */
        .animate-float-slow {
            animation: float-slow 8s ease-in-out infinite;
        }

        .animate-float-reverse {
            animation: float-reverse 10s ease-in-out infinite;
            animation-delay: 2s;
        }

        .animate-float-subtle {
            animation: float-subtle 6s ease-in-out infinite;
        }

        .animate-float-small {
            animation: float-small 5s ease-in-out infinite;
        }

        .animate-float-complex {
            animation: float-complex 7s ease-in-out infinite;
        }

        .animate-bounce-slow {
            animation: bounce-slow 4s ease-in-out infinite;
        }

        .animate-bounce-small {
            animation: bounce-small 3s ease-in-out infinite;
        }

        .animate-spin-slow {
            animation: spin-slow 20s linear infinite;
        }

        .animate-pulse-glow {
            animation: pulse-glow 2s ease-in-out infinite;
        }

        .animate-pulse-subtle {
            animation: pulse-subtle 4s ease-in-out infinite;
        }

        .animate-slide-in-scale {
            animation: slide-in-scale 0.8s ease-out forwards;
        }

        .animate-slide-in-left {
            animation: slide-in-left 1s ease-out forwards;
        }

        .animate-slide-up-stagger {
            animation: slide-up-stagger 0.8s ease-out forwards;
        }

        .animate-slide-up-bounce {
            animation: slide-up-bounce 1s ease-out forwards;
        }

        .animate-scale-in-bounce {
            animation: scale-in-bounce 0.6s ease-out forwards;
        }

        .animate-scale-in-complex {
            animation: scale-in-complex 0.8s ease-out forwards;
        }

        .animate-gradient-text {
            background-size: 200% 200%;
            animation: gradient-text 4s ease infinite;
        }

        .animate-gradient-pulse {
            background-size: 200% 200%;
            animation: gradient-pulse 3s ease infinite;
        }

        .animate-particle-float {
            animation: particle-float 6s linear infinite;
        }

        .animate-particle-float-card {
            animation: particle-float-card 4s linear infinite;
        }

        /* Enhanced mobile optimizations */
        @media (max-width: 768px) {
            .work-card {
                padding: 1.5rem;
            }
            
            .icon-wrapper {
                width: 4rem;
                height: 4rem;
            }

            .animate-scale-in-complex {
                animation-duration: 0.6s;
            }

            /* Reduce complex animations on mobile */
            .animate-float-complex {
                animation: float-subtle 4s ease-in-out infinite;
            }
        }

        /* Enhanced accessibility */
        @media (prefers-reduced-motion: reduce) {
            * {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
            
            .animate-particle-float,
            .animate-particle-float-card {
                animation: none !important;
            }
        }

        /* Enhanced performance optimizations */
        .work-card,
        .product-mockup,
        .floating-element {
            will-change: transform;
            backface-visibility: hidden;
            perspective: 1000px;
        }

        /* Smooth scrolling */
        html {
            scroll-behavior: smooth;
        }
    `}</style>
));

export default Product;