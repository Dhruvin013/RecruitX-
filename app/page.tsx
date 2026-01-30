import Link from "next/link";

export default function Home() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <div className="gradient-bg text-white py-20 relative overflow-hidden">
                {/* Animated background shapes */}
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-float"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-300 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }}></div>
                    <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-300 rounded-full blur-3xl animate-pulse-slow"></div>
                </div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-6xl md:text-7xl font-bold mb-6 animate-fade-in">
                            Transform Your Hiring Process
                        </h1>
                        <p className="text-xl md:text-2xl mb-8 text-blue-100 animate-slide-in-left" style={{ animationDelay: "0.2s" }}>
                            AI-powered recruitment platform with comprehensive career development tools
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex gap-6 justify-center flex-wrap animate-slide-up" style={{ animationDelay: "0.4s" }}>
                            <Link href="/student" className="bg-white text-primary px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-2xl hover:scale-110 active:scale-105 relative overflow-hidden group">
                                <span className="relative z-10">Student Portal</span>
                                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </Link>
                            <Link href="/interviewer" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:bg-white hover:text-primary hover:scale-110 active:scale-105">
                                Interviewer Portal
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Advanced Features Showcase */}
            <div className="container mx-auto px-6 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4 gradient-text">Powerful Career Tools</h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Everything you need to land your dream job, all in one platform
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                    <Link href="/resources/resume-builder" className="card hover-lift group" style={{ animationDelay: "0.1s" }}>
                        <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:rotate-6 transition-all duration-300 animate-float">
                            <svg className="w-7 h-7 text-primary group-hover:scale-125 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">Resume Builder</h3>
                        <p className="text-gray-600 text-sm">
                            Create ATS-optimized resumes with professional templates
                        </p>
                    </Link>

                    <Link href="/resources/interview-prep" className="card hover-lift group" style={{ animationDelay: "0.2s" }}>
                        <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-secondary/20 group-hover:rotate-6 transition-all duration-300 animate-float" style={{ animationDelay: "0.5s" }}>
                            <svg className="w-7 h-7 text-secondary group-hover:scale-125 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold mb-2 group-hover:text-secondary transition-colors">Interview Prep</h3>
                        <p className="text-gray-600 text-sm">
                            Master technical & behavioral interviews with expert guidance
                        </p>
                    </Link>

                    <Link href="/resources/career-center" className="card hover-lift group" style={{ animationDelay: "0.3s" }}>
                        <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/20 group-hover:rotate-6 transition-all duration-300 animate-float" style={{ animationDelay: "1s" }}>
                            <svg className="w-7 h-7 text-accent group-hover:scale-125 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">Career Center</h3>
                        <p className="text-gray-600 text-sm">
                            Salary insights, career paths & industry trends
                        </p>
                    </Link>

                    <Link href="/tools/skills-assessment" className="card hover-lift group" style={{ animationDelay: "0.4s" }}>
                        <div className="w-14 h-14 bg-warning/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-warning/20 group-hover:rotate-6 transition-all duration-300 animate-float" style={{ animationDelay: "1.5s" }}>
                            <svg className="w-7 h-7 text-warning group-hover:scale-125 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold mb-2 group-hover:text-warning transition-colors">Skills Assessment</h3>
                        <p className="text-gray-600 text-sm">
                            Test and validate your technical skills with certificates
                        </p>
                    </Link>
                </div>

                {/* Core Features */}
                <div className="section-divider"></div>
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">Core Platform Features</h2>
                    <p className="text-xl text-gray-600">Automated recruitment pipeline powered by AI</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    <div className="card text-center">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold mb-3">Automated Filtering</h3>
                        <p className="text-gray-600">
                            Smart algorithms evaluate code efficiency and automatically shortlist top performers
                        </p>
                    </div>

                    <div className="card text-center">
                        <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold mb-3">Real-Time Assessment</h3>
                        <p className="text-gray-600">
                            Live code editor with instant compilation and test case execution
                        </p>
                    </div>

                    <div className="card text-center">
                        <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold mb-3">Analytics Dashboard</h3>
                        <p className="text-gray-600">
                            Comprehensive insights into candidate performance and hiring metrics
                        </p>
                    </div>
                </div>

                {/* Stats Section */}
                <div className="grid md:grid-cols-4 gap-8 mt-20 max-w-5xl mx-auto">
                    <div className="text-center">
                        <div className="text-5xl font-bold gradient-text mb-2">120:3</div>
                        <div className="text-gray-600">Funnel Efficiency</div>
                    </div>
                    <div className="text-center">
                        <div className="text-5xl font-bold gradient-text mb-2">1000+</div>
                        <div className="text-gray-600">Concurrent Tests</div>
                    </div>
                    <div className="text-center">
                        <div className="text-5xl font-bold gradient-text mb-2">15+</div>
                        <div className="text-gray-600">Career Tools</div>
                    </div>
                    <div className="text-center">
                        <div className="text-5xl font-bold gradient-text mb-2">10%</div>
                        <div className="text-gray-600">Interview Rate</div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="mt-20 text-center bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-2xl p-12">
                    <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Career?</h2>
                    <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                        Join thousands of successful candidates who landed their dream jobs using RecruitX
                    </p>
                    <div className="flex gap-4 justify-center flex-wrap">
                        <Link href="/student" className="btn-primary">
                            Get Started Free
                        </Link>
                        <Link href="/resources/resume-builder" className="btn-outline">
                            Build Your Resume
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
